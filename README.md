# FinFlow — Finance Dashboard

A modern, responsive finance dashboard built with **React + Vite**. Tracks income, expenses, and spending patterns with beautiful charts and role-based UI.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server (localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel          # follow prompts (Framework: Vite, Output: dist)
vercel --prod   # promote to production
```

### Option B — Vercel Dashboard (Recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** ✅

> The `vercel.json` file already handles SPA routing (all routes → `index.html`).

---

## 📁 Project Structure

```
finflow/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Charts/
│   │   │   ├── AreaTrend.jsx        # 7-month area chart
│   │   │   ├── MonthlyBar.jsx       # Grouped bar chart (mini + full)
│   │   │   └── PieBreakdown.jsx     # Donut pie chart
│   │   ├── Dashboard/
│   │   │   ├── RecentActivity.jsx   # Latest transactions list
│   │   │   └── SummaryCards.jsx     # 4 KPI cards
│   │   ├── Insights/
│   │   │   ├── CategoryChart.jsx    # Horizontal bar chart
│   │   │   └── KeyInsights.jsx      # 6 insight cards
│   │   ├── Layout/
│   │   │   ├── BottomNav.jsx        # Mobile bottom navigation
│   │   │   ├── Sidebar.jsx          # Desktop/mobile sidebar
│   │   │   └── Topbar.jsx           # Header with search & theme
│   │   ├── Transactions/
│   │   │   ├── AddEditModal.jsx     # Add / Edit form modal
│   │   │   ├── Filters.jsx          # Search, type, category filters
│   │   │   ├── Pagination.jsx       # Page controls
│   │   │   ├── TransactionCards.jsx # Mobile card view
│   │   │   └── TransactionTable.jsx # Desktop table view
│   │   └── ui/
│   │       ├── ChartTooltip.jsx     # Recharts custom tooltips
│   │       ├── Icon.jsx             # SVG icon library
│   │       └── Toast.jsx            # Toast notifications
│   ├── context/
│   │   └── AppContext.jsx           # Global state (React Context)
│   ├── data/
│   │   └── mockData.js              # Seed transactions & chart data
│   ├── hooks/
│   │   ├── useLocalStorage.js       # Persistent localStorage hook
│   │   └── useWindowSize.js         # Responsive breakpoint hook
│   ├── pages/
│   │   ├── Dashboard.jsx            # Overview page
│   │   ├── Insights.jsx             # Analytics page
│   │   └── Transactions.jsx         # Transactions page
│   ├── styles/
│   │   └── globals.css              # CSS variables, animations, layout
│   ├── utils/
│   │   └── formatters.js            # fmtINR, fmtShort, exportCSV
│   ├── App.jsx                      # Root layout component
│   └── main.jsx                     # React entry point
├── index.html
├── package.json
├── vite.config.js
├── vercel.json                      # SPA routing config
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Dashboard** | 4 KPI cards, Area trend chart, Pie breakdown, Monthly snapshot, Recent activity |
| **Transactions** | Sortable table (desktop) / card list (mobile), search, filter by type & category, pagination (10/page) |
| **Insights** | 6 KPI insights, horizontal bar chart, full monthly grouped bar chart |
| **Role-Based UI** | Admin: Add / Edit / Delete / Export CSV · Viewer: Read-only |
| **Dark / Light Mode** | Toggle via topbar; persisted to localStorage |
| **Responsive** | Mobile (bottom nav + card list) · Tablet · Desktop (sidebar + table) |
| **Persistence** | Transactions, role, theme all saved to localStorage |
| **CSV Export** | One-click export for Admin role |
| **Toast Notifications** | Feedback on add / edit / delete / export |
| **Form Validation** | Required fields + valid amount checks |
| **Empty States** | Friendly UI for no-result filters |
| **Animations** | fadeIn, slideUp, slideLeft, stagger delays, countUp |

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool & dev server
- **Recharts** — Charts (Area, Bar, Pie)
- **React Context** — State management
- **CSS Variables** — Theming system
- **localStorage** — Data persistence
- **Google Fonts** — Sora + DM Sans + JetBrains Mono

---

## 👤 Roles

Switch role from the sidebar footer (click the role badge):

- **Admin** — Full access: add, edit, delete transactions, export CSV
- **Viewer** — Read-only: view all data, no mutation controls shown

---

*Built for Prozenix Finance Dashboard Assessment — April 2025*
