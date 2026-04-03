# Homestay Management System

A comprehensive solution for managing homestay bookings and operations, featuring a web-based administrative dashboard and a mobile application for customers.

## Project Structure

- **`admin-web/`**: A high-performance web dashboard built with **Next.js 16** and **TypeScript**, designed for property managers to handle bookings, inventory, and analytics.
- **`customer-mobile/`**: A cross-platform mobile application developed with **Expo (React Native)**, allowing customers to browse properties, check availability, and manage their stays.

## Core Technologies

- **Frontend (Web):** Next.js (App Router), React 19, Tailwind CSS.
- **Frontend (Mobile):** React Native, Expo.
- **Backend-as-a-Service:** **Supabase** (PostgreSQL, Authentication, Real-time Database).
- **Language:** TypeScript.

## Key Features

- **Centralized Management:** Real-time synchronization between the web admin portal and customer mobile app via Supabase.
- **Responsive Web Dashboard:** Optimized for both desktop and tablet views for on-the-go management.
- **Cross-Platform Mobile App:** Single codebase for Android and iOS deployments.
- **Secure Authentication:** Built-in user authentication and role-based access control.

## Setup Instructions

### Admin Web
1. Navigate to `admin-web/`.
2. Install dependencies: `npm install`.
3. Configure your Supabase environment variables in a `.env.local` file.
4. Start development: `npm run dev`.

### Customer Mobile
1. Navigate to `customer-mobile/`.
2. Install dependencies: `npm install`.
3. Start Expo: `npx expo start`.
4. Run on emulator or physical device via the Expo Go app.

---
*A modern approach to vacation rental and homestay hospitality management.*
