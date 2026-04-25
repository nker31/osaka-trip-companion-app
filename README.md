# 🇯🇵 Osaka Travel Companion 2026

A mobile-first, offline-capable Progressive Web App (PWA) designed to manage the itinerary, budget, and travel documents for the Osaka 2026 trip. 

This app replaces the static `OSAKA.md` file with a functional, interactive tool tailored for use during travel, especially during the busy Golden Week period.

## 🚀 Key Features

- **📍 Today Dashboard:** Smart view that automatically shows the current day's itinerary. Includes "Tap-to-Copy" for locations and one-tap Google Maps directions.
- **📅 Interactive Timeline:** A full view of the 6-day trip (Apr 30 - May 5) with collapsible sections for better focus.
- **💳 Advanced Budget Tracker:** 
  - Track spending in **JPY** and **THB**.
  - Automatic conversion using a fixed rate (1 JPY = 0.2 THB).
  - Categorize by payment method: **Cash, Credit Card, Travel Card, or IC Card**.
  - Persistent storage using `localStorage`.
- **🎫 Passes & QR Vault:** 
  - Flight details (Peach Aviation & Thai Vietjet) and Hotel address (Bracket Hotel Hommachi).
  - **Dynamic Upload:** Add your own QR codes (Visit Japan Web, Entry Passes) by uploading screenshots directly from your phone.
- **🌓 Dual Theme:** Light and Dark mode support for high-visibility during the day and battery saving at night.
- **📶 Offline-First:** Built as a PWA. Once added to the home screen, it works without an internet connection.

## 🛠️ Tech Stack

- **Framework:** React + TypeScript (Vite)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **PWA:** `vite-plugin-pwa`
- **Storage:** LocalStorage (for expenses and custom passes)

## 📦 Getting Started

### Local Development

1. **Clone & Install:**
   ```bash
   cd osaka-companion-app
   npm install
   ```

2. **Run Dev Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

## 📱 Installation on iOS

To get the full experience and offline support:
1. Open the deployed URL in **Safari**.
2. Tap the **Share** button.
3. Select **"Add to Home Screen"**.
4. Open the app from your Home Screen.

## 📁 Project Structure

- `src/data/itinerary.json`: The "Source of Truth" for the trip schedule.
- `src/components/`:
  - `TodayView.tsx`: The intelligent daily dashboard.
  - `TimelineView.tsx`: The full 6-day itinerary.
  - `PassesView.tsx`: Vault for flights, hotel, and dynamic QR codes.
  - `BudgetView.tsx`: The financial tracker.

---
*Safe travels to Osaka! 🌸✈️*
