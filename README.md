# Finance Dashboard

A clean, interactive finance dashboard built with React, TypeScript, and Material UI. Users can track their financial activity, explore transactions, and understand spending patterns through data visualizations and insights.

---

## Live Features

### 1. Dashboard Overview
- **Summary cards** — Total Balance, Income, and Expenses with percentage trends vs previous month
- **Balance Trend chart** — Area chart showing cumulative balance over time (time-based visualization)
- **Spending Breakdown chart** — Interactive donut chart with category breakdown (categorical visualization)
- **Monthly Comparison chart** — Grouped bar chart comparing income vs expenses per month
- **Recent Activity** — Latest 5 transactions with quick navigation to full list
- **Marquee ticker** — Scrolling financial keywords for editorial flavor

### 2. Transactions Section
- Full transaction table with **Date**, **Description**, **Category**, **Amount** columns
- **Search** — Debounced text search across description, category, and amount
- **Filter by category** — Dropdown with all 11 categories
- **Filter by type** — Toggle between All / Income / Expense
- **Sorting** — Click column headers to sort by date, amount, or category (asc/desc)
- **Active filter indicator** with one-click reset
- **Add transaction** — Dialog form with type toggle, amount, date, category, description (admin only)
- **Edit transaction** — Pre-populated form dialog (admin only)
- **Delete transaction** — With confirmation hover state (admin only)
- **Empty state** — Graceful UI when filters return no results

### 3. Role-Based UI (RBAC)
- **Admin** — Can view, add, edit, and delete transactions
- **Viewer** — Can only view data; add/edit/delete controls are hidden
- **Role switcher** — Toggle in the sidebar switches roles instantly
- **Role badge** — Header shows current role with distinct visual treatment
- No backend required — roles are simulated on the frontend via Zustand store

### 4. Insights Section
- **Top Spending Category** — Identifies the largest expense category with percentage
- **Monthly Spending Trend** — Compares current vs previous month expenses
- **Savings Rate** — Calculates what percentage of income was saved
- **Fixed Costs Check** — Analyzes bills/recurring expenses as a proportion
- **Dining Frequency** — Flags high dining transaction counts with savings tip
- **Top Spending Categories** — Horizontal progress bars ranked by amount
- **Monthly Overview** — Income vs expense bars for each month with net calculation

### 5. State Management
- **Zustand** for all application state (no Context wrapper nesting)
- `useTransactionStore` — Transaction CRUD, filters, sort state
- `useUserStore` — Current role, role switching, permission checks
- `useDashboardStore` — UI preferences (sidebar, time range)
- Custom hooks: `useFilteredTransactions` (memoized filter/sort pipeline), `useRoleAccess` (permission checks)

### 6. UI/UX Quality
- Fully **responsive** — works on mobile, tablet, and desktop via MUI Grid breakpoints
- **Empty states** — graceful placeholders when no data or no filter results
- **Loading skeletons** — card, table, and chart skeleton components
- **Animations** — Framer Motion scroll reveals, 3D card tilt, staggered entry sequences
- **Glass morphism** — Frosted glass cards with backdrop blur
- **Grain overlay** — Subtle film grain texture for atmosphere
- Clean scrollbar styling, custom selection color

### Optional Enhancements Implemented
- Animations and transitions (Framer Motion throughout)
- Advanced filtering (search + category + type combined)
- Interactive chart hover states (donut sector expansion, tooltip sync with legend)

### SEO and Discoverability Improvements
- Route-aware metadata for title, description, keywords, canonical URL, Open Graph, and Twitter tags
- Base HTML metadata in [index.html](index.html) for robots, viewport, theme color, and social sharing defaults
- Canonical URL updates on route changes to avoid duplicate-content issues in SPA navigation
- Share-friendly metadata for key pages: Dashboard, Transactions, and Insights

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 5.9 |
| Build Tool | Vite 8 |
| UI Library | Material UI (MUI) v7 |
| Animation | Framer Motion 12 |
| Charts | Recharts 3 |
| State Management | Zustand 5 |
| Routing | React Router v7 |
| Styling | MUI Theme + Emotion + CSS Variables |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd finance

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
# Type-check + build
npm run build

# Preview the production build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Project Architecture

```
src/
├── config/           # MUI theme, chart configuration
├── constants/        # Color tokens, typography tokens, categories, roles
├── data/             # Mock transaction data (52 entries), insight generators
├── types/            # TypeScript interfaces (Transaction, Insight, User)
├── store/            # Zustand stores (transactions, user/roles, dashboard)
├── hooks/            # Custom hooks (filtered transactions, role access)
├── utils/            # Formatters (currency, date) and calculations (balance, grouping)
├── styles/           # CSS variables, global resets, font imports
├── providers/        # AppProviders (Theme + Router wrapper)
├── routes/           # React Router route definitions
├── layouts/          # DashboardLayout (sidebar + header + outlet)
├── pages/            # DashboardPage, TransactionsPage, InsightsPage
└── components/
    ├── ui/           # TiltCard, RevealSection, GrainOverlay, EmptyState, Skeletons
    ├── common/       # SearchInput, CategoryChip
    ├── cards/        # SummaryCard, InsightCard
    ├── charts/       # BalanceTrendChart, SpendingBreakdownChart, MonthlyComparisonChart
    ├── transactions/ # TransactionTable, TransactionFilters, TransactionForm, TransactionRow
    ├── insights/     # InsightsList
    └── layout/       # Sidebar, Header, RoleSwitcher
```

### Key Architectural Decisions

1. **Zustand over Context** — Simpler API, no provider nesting, built-in selectors for performance
2. **Barrel exports** — Every folder has an `index.ts` for clean imports (`import { X } from '../store'`)
3. **Separation of concerns** — Types, constants, data, stores, hooks, and components are fully isolated
4. **Design tokens** — Colors and typography defined once in `constants/`, consumed by CSS variables, MUI theme, and chart config
5. **File headers** — Every file starts with a JSDoc block explaining its purpose and exports
6. **Mock data** — 52 realistic transactions across 4 months with varied categories and amounts

---

## Requirement Mapping

| Requirement | Implementation | Location |
|---|---|---|
| Summary cards (Balance, Income, Expenses) | SummaryCard with trends | `pages/DashboardPage.tsx` |
| Time-based visualization | BalanceTrendChart (area chart) | `components/charts/BalanceTrendChart.tsx` |
| Categorical visualization | SpendingBreakdownChart (donut) | `components/charts/SpendingBreakdownChart.tsx` |
| Transaction list with details | TransactionTable + TransactionRow | `components/transactions/` |
| Simple filtering | Category dropdown + type toggle | `TransactionFilters.tsx` |
| Sorting or search | Column sort + debounced search | `TransactionTable.tsx`, `SearchInput.tsx` |
| Role-based UI (Viewer/Admin) | RoleSwitcher + useRoleAccess hook | `components/layout/RoleSwitcher.tsx` |
| Viewer can only see data | Edit/delete hidden when role=viewer | `TransactionRow.tsx`, `TransactionsPage.tsx` |
| Admin can add/edit | TransactionForm dialog | `TransactionForm.tsx` |
| Highest spending category | InsightCard (highest_spending) | `data/insights.ts`, `InsightCard.tsx` |
| Monthly comparison | MonthlyComparisonChart + insight | `MonthlyComparisonChart.tsx` |
| Useful observations | Savings rate, dining frequency, fixed costs | `data/insights.ts` |
| State management | Zustand stores | `store/` |
| Responsive design | MUI Grid breakpoints + clamp() fonts | All components |
| Empty/no-data states | EmptyState component | `components/ui/EmptyState.tsx` |

---

## Design System

### Color Palette
- **Primary**: Navy indigo `#3B52E5` — trust, stability, professionalism
- **Income**: Emerald `#059669` — growth, positive
- **Expense**: Rose `#E11D48` — attention, caution
- **Secondary**: Amber `#F59E0B` — highlights, warnings
- **Backgrounds**: Cool grays (`#F8F9FC`, `#F1F3F9`)
- **Text**: Slate scale (`#0F172A`, `#64748B`)

### Typography
- **Headings**: Plus Jakarta Sans (500-800 weight) — modern, professional
- **Body**: Inter (400-700 weight) — highly readable, industry standard
- Responsive font sizes using `clamp()` throughout

### Component Patterns
- Glass morphism cards with `backdrop-filter: blur(12px)`
- Soft shadows with 16px border radius
- Framer Motion 3D tilt on interactive cards
- Scroll-triggered reveal animations on all sections
- Staggered entry sequences for card grids

---

## Data

The app ships with **52 mock transactions** spanning January-April 2026, covering:
- 11 categories: Food & Dining, Shopping, Transportation, Entertainment, Bills, Healthcare, Education, Salary, Freelance, Investment, Other
- Both income and expense types
- Realistic amounts and descriptions
- Multiple income sources (salary, freelance, investments)

Insights are **derived dynamically** from the transaction data, not hardcoded.

---

## Assumptions

1. **No backend** — All data is mock/static as specified in the assignment
2. **No authentication** — Role switching is a frontend-only toggle for demonstration
3. **No data persistence** — Data resets on page refresh (could add localStorage)
4. **Currency** — USD formatting used throughout
5. **Date range** — Mock data spans Jan-Apr 2026 for a realistic multi-month view
