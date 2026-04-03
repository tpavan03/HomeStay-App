import { useState } from "react";
import { Alert, Button, SafeAreaView, ScrollView, Text, TextInput } from "react-native";
import { supabase } from "./src/lib/supabase";

function isValidDateYYYYMMDD(s: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export default function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("1");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!name.trim()) return Alert.alert("Name is required");
    if (!phone.trim()) return Alert.alert("Phone is required");
    if (!isValidDateYYYYMMDD(checkin)) return Alert.alert("Check-in must be YYYY-MM-DD");
    if (!isValidDateYYYYMMDD(checkout)) return Alert.alert("Check-out must be YYYY-MM-DD");

    const guestsCount = parseInt(guests, 10);
    if (!Number.isFinite(guestsCount) || guestsCount < 1) return Alert.alert("Guests must be >= 1");

    setLoading(true);
    try {
      // Upsert customer by phone
      const { data: cust, error: custErr } = await supabase
        .from("customers")
        .upsert(
          { name: name.trim(), phone: phone.trim(), email: email.trim() || null },
          { onConflict: "phone" }
        )
        .select("id")
        .single();

      if (custErr) throw custErr;

      // Create booking
      const { error: bookErr } = await supabase.from("bookings").insert({
        customer_id: cust.id,
        checkin_date: checkin,
        checkout_date: checkout,
        guests_count: guestsCount,
        notes: notes.trim() || null,
        status: "NEW",
      });

      if (bookErr) throw bookErr;

      Alert.alert("Submitted!", "Your booking request has been sent.");
      setName("");
      setPhone("");
      setEmail("");
      setCheckin("");
      setCheckout("");
      setGuests("1");
      setNotes("");
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <ScrollView contentContainerStyle={{ gap: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Homestay Booking</Text>

        <Text>Name*</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Full name"
          style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Phone*</Text>
        <TextInput value={phone} onChangeText={setPhone} placeholder="+91..."
          keyboardType="phone-pad" style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Email (optional)</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="email@example.com"
          keyboardType="email-address" style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Check-in (YYYY-MM-DD)*</Text>
        <TextInput value={checkin} onChangeText={setCheckin} placeholder="2025-12-25"
          style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Check-out (YYYY-MM-DD)*</Text>
        <TextInput value={checkout} onChangeText={setCheckout} placeholder="2025-12-27"
          style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Guests*</Text>
        <TextInput value={guests} onChangeText={setGuests} keyboardType="number-pad"
          style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

        <Text>Notes (optional)</Text>
        <TextInput value={notes} onChangeText={setNotes} placeholder="Any requests..."
          style={{ borderWidth: 1, padding: 10, borderRadius: 8, height: 90 }}
          multiline />

        <Button title={loading ? "Submitting..." : "Submit Booking"} onPress={submit} disabled={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}
