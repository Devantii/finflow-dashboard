# FinFlow — Financial Dashboard

> A modern, production-grade financial dashboard built with React + Vite, Tailwind CSS, and Zustand.

![FinFlow Dashboard](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat-square&logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-4.4-orange?style=flat-square)
![Recharts](https://img.shields.io/badge/Recharts-2.10-22B5BF?style=flat-square)

---

## 🚀 Features

### Core
- **Transaction Dashboard** — View all income & expenses in a clean, responsive list
- **Search & Filtering** — Real-time search by title/category + filter chips per category
- **Smart Sorting** — Sort by date, amount, or category instantly
- **Role-Based UI** — Switch between `Viewer` (read-only) and `Admin` (full CRUD) roles
- **Insights Panel** — AI-style smart insights, highest spending category, monthly comparison

### Optional (All Included)
- 🌙 **Dark / Light Mode Toggle** — Persists across sessions
- 💾 **LocalStorage Persistence** — Data survives page refreshes via Zustand `persist`
- 📤 **Export CSV & JSON** — Download filtered transactions in one click
- 📊 **Charts** — 6-month income/expense bar chart + spending category pie chart
- 🏷️ **Category Filter Chips** — Quick filter by any category
- ✨ **Animations** — Staggered fade/slide-in, hover transitions, modal scale-in

---

## 🧱 Tech Stack

| Tech | Purpose |
|------|---------|
| **React 18** | UI framework |
| **Vite** | Lightning-fast build tool |
| **Tailwind CSS 3** | Utility-first styling |
| **Zustand** | Global state management with persistence |
| **Recharts** | Bar chart + Pie chart for insights |
| **date-fns** | Date formatting & calculations |
| **Lucide React** | Icon library |
| **clsx** | Conditional classnames |

---

## 📁 Folder Structure

```
finflow/
├── index.html                    # HTML entry point (loads Google Fonts)
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind theme (custom colors, animations)
├── postcss.config.js             # PostCSS setup
├── package.json
└── src/
    ├── main.jsx                  # React DOM root
    ├── App.jsx                   # Root layout: Header + Stats + Grid
    ├── index.css                 # Global styles, component classes, dark/light vars
    ├── data/
    │   └── mockData.js           # 22 sample transactions, categories, colors, icons
    ├── store/
    │   └── useStore.js           # Zustand store (transactions, role, darkMode, filters)
    ├── utils/
    │   └── helpers.js            # Pure functions: calculations, filtering, export
    └── components/
        ├── Header.jsx            # App bar: logo, role switcher, dark mode toggle
        ├── StatsCards.jsx        # 4 KPI cards: balance, income, expenses, savings rate
        ├── TransactionList.jsx   # Search, sort, category chips, transaction rows
        ├── TransactionModal.jsx  # Add/Edit modal form with validation
        └── InsightsPanel.jsx     # Smart insights, monthly comparison, charts
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/Devantii/finflow-dashboard.git
cd finflow-dashboard

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Build for Production

```bash
npm run build     # outputs to /dist
npm run preview   # preview production build
```

---

## 🎯 Usage Guide

### Role Switching
Click the role dropdown in the header to switch between:
- **Viewer** — Can only browse and export transactions
- **Admin** — Can add, edit, and delete transactions

### Adding a Transaction
1. Switch role to **Admin**
2. Click **Add Transaction** button
3. Fill in title, amount, category, date, and type
4. Click **Add Transaction** in the modal

### Exporting Data
Click the **Export** button → choose CSV or JSON
The exported file contains the currently filtered/searched view.

### Dark Mode
Click the sun/moon icon in the top-right header. Preference is saved automatically.

---

## 📊 Insights Logic

All calculations live in `src/utils/helpers.js`:

| Function | Description |
|----------|-------------|
| `calcTotalIncome(txs)` | Sums all income transactions |
| `calcTotalExpenses(txs)` | Sums all expense transactions |
| `calcNetBalance(txs)` | Income minus expenses |
| `calcSavingsRate(txs)` | `(income - expenses) / income × 100` |
| `calcSpendingByCategory(txs)` | Grouped expense totals per category |
| `findHighestSpendingCategory(txs)` | Top category by total spend |
| `calcMonthlyComparison(txs)` | Current vs previous month stats |
| `buildMonthlyChartData(txs)` | 6 months of income/expense for bar chart |
| `generateInsights(txs)` | Smart insight messages based on data |
| `filterAndSort(txs, filters)` | Combined search + category + sort |
| `exportCSV(txs)` / `exportJSON(txs)` | Client-side file download |

---

## 🎨 Design System

### Colors
- **Background**: `#080b14` (dark) / `#f8fafc` (light)
- **Brand**: `#3d5af1` (blue-indigo)
- **Income**: `#10e8a4` (green)
- **Expense**: `#ff5572` (red)
- **Accent**: Purple `#b57bee`, Yellow `#ffd166`, Blue `#4db6ff`

### Typography
- **Display/UI**: [Sora](https://fonts.google.com/specimen/Sora) — geometric, professional
- **Numbers**: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — clear monospace for financial data

### Animations
- Staggered card reveals on load (`animation-delay`)
- Smooth modal scale-in
- Row fade-in for transaction list
- Hover transitions on all interactive elements

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

---

## 👤 Author

**Devanti**  
GitHub: [github.com/Devantii](https://github.com/Devantii)

---

## 📄 License

MIT
