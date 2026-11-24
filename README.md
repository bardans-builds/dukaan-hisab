# Dukaan Hisab (दुकान हिसाब / ଦୋକାନ ହିସାବ)

> **A personal daily business companion for small shop owners and local retail merchants in India.**

Dukaan Hisab is a lightweight, mobile-first business accounting and daily performance tracking application designed for local shopkeepers who may have limited technical accounting knowledge.

Instead of traditional, complicated bookkeeping sheets, Dukaan Hisab provides a friendly daily narrative ("Today's Dukaan Story"), real-time operational health indicators ("Business Pulse"), an authentic evening closing ritual, and dignity-focused habit recognition.

---

## Key Features

- **Today's Dukaan Story**: A narrative breakdown of daily earnings, spending, estimated profit/loss, and physical counter cash vs. bank UPI reconciliation.
- **Business Pulse**: Visual state indicator (`Doing Well`, `Needs Attention`, `Records Incomplete`) based strictly on real transaction data.
- **Evening Daily Closing Ritual**: End-of-day shutter closing routine with cash counter reconciliation, UPI bank confirmation, and a 4-point verification checklist.
- **Meaningful Small Wins**: Recognizes genuine daily bookkeeping habits without gamified gimmicks.
- **4 Core Business Capabilities**:
  1. Complete Business Records (Sales, Stock, Rent, Utilities, Khata, Miscellaneous) with Cash & UPI payment tracking.
  2. Automatic Profit & Loss calculation (`Estimated Profit = Income - Expenses`).
  3. Historical Business Comparisons (vs. Yesterday, vs. 5 Days Ago, vs. Same Date Last Year).
  4. Honest Business Insights & Spending Drivers (rule-based observations).
- **Trilingual Accessibility**: Fully localized in **English**, **Hindi (हिन्दी)**, and **Odia (ଓଡ଼ିଆ)** with pure single-language presentation.
- **Privacy-First & Offline-Ready**: Client-side storage via browser `localStorage`. No mandatory external backend or data transmission.

---

## Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Inter, Noto Sans Devanagari, and Noto Sans Oriya

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/bardans-builds/dukaan-hisab.git

# Navigate to project directory
cd dukaan-hisab

# Install dependencies
npm install
```

### Running Locally

```bash
# Start Vite development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
# Compile and bundle for production
npm run build

# Preview production build locally
npm run preview
```

---

## License

ISC License. Built for Scaler YIIC9.
