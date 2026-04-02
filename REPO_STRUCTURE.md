# REPO_STRUCTURE.md — Finance Dashboard

> **Purpose**: This file documents the full repository structure. Claude must read this file at the start of every iteration to understand the project layout before making changes. Update this file whenever files/folders are added or removed.

---

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Material UI (MUI) v6
- **Animation**: Framer Motion
- **Charts**: Recharts
- **State Management**: Zustand
- **Routing**: React Router v6
- **Styling**: CSS Variables + MUI Theme + Emotion

---

## Root Files

```
finance/
├── CLAUDE.md                    # Design system rules — Claude reads this first
├── REPO_STRUCTURE.md            # This file — full repo map
├── project.md                   # Assignment requirements / brief
├── index.html                   # Vite HTML entry point
├── package.json                 # Dependencies and scripts
├── vercel.json                  # Vercel SPA rewrites for client-side routing
├── tsconfig.json                # TypeScript config (base)
├── tsconfig.app.json            # TypeScript config (app)
├── tsconfig.node.json           # TypeScript config (node/vite)
├── vite.config.ts               # Vite build configuration
├── eslint.config.js             # ESLint configuration
└── .gitignore                   # Git ignore rules
```

---

## Source Directory (`src/`)

```
src/
├── main.tsx                     # App entry point — mounts React root
├── App.tsx                      # Root component — wraps AppProviders + AppRoutes
├── index.css                    # Root CSS import (loads globals)
├── vite-env.d.ts                # Vite TypeScript env declarations
│
├── assets/                      # Static assets
│   ├── fonts/                   # Custom font files (if self-hosted)
│   └── images/                  # Static images, icons, illustrations
│
├── config/                      # App-wide configuration
│   ├── theme.ts                 # MUI createTheme() — palette, typography, components
│   └── chart.ts                 # Recharts shared config — colors, defaults, animation
│
├── constants/                   # Immutable values and design tokens
│   ├── index.ts                 # Barrel export for all constants
│   ├── colors.ts                # COLORS object + CATEGORY_COLORS map
│   ├── typography.ts            # FONTS, FONT_SIZES, FONT_WEIGHTS, LETTER_SPACING
│   ├── categories.ts            # CATEGORIES array, CATEGORY_COLORS, CATEGORY_ICONS
│   └── roles.ts                 # ROLES enum, ROLE_PERMISSIONS map
│
├── data/                        # Mock/static data
│   ├── transactions.ts          # MOCK_TRANSACTIONS array (50+ entries)
│   ├── users.ts                 # MOCK_USERS array, DEFAULT_USER
│   └── insights.ts              # Insight derivation helpers
│
├── types/                       # TypeScript type definitions
│   ├── index.ts                 # Barrel export for all types
│   ├── transaction.ts           # Transaction, TransactionType, TransactionFilter
│   ├── dashboard.ts             # DashboardSummary, BalanceTrend, SpendingBreakdown
│   ├── user.ts                  # User, UserRole, RolePermissions
│   └── insight.ts               # Insight, MonthlyComparison, CategorySpending
│
├── store/                       # Zustand state management
│   ├── index.ts                 # Barrel export for all stores
│   ├── useTransactionStore.ts   # Transactions CRUD, filters, computed totals
│   ├── useUserStore.ts          # Current user/role, switchRole(), permission checks
│   └── useDashboardStore.ts     # Time range, sidebar, UI preferences
│
├── hooks/                       # Custom React hooks
│   ├── index.ts                 # Barrel export for all hooks
│   ├── useFilteredTransactions.ts  # Filter/sort/search transactions (memoized)
│   ├── usePageMeta.ts           # Route-level SEO metadata updates (title/meta/canonical)
│   ├── useDashboardSummary.ts   # Compute balance, income, expenses, trends
│   └── useRoleAccess.ts         # Role-based permission checks (isAdmin, canEdit)
│
├── utils/                       # Pure utility functions
│   ├── index.ts                 # Barrel export for all utils
│   ├── formatters.ts            # formatCurrency, formatDate, formatPercentage
│   └── calculations.ts          # calculateBalance, groupByCategory, groupByMonth
│
├── styles/                      # Global CSS
│   ├── variables.css            # CSS custom properties (design tokens)
│   └── globals.css              # Base resets, fonts import, scrollbar, keyframes
│
├── providers/                   # React context/provider wrappers
│   ├── index.ts                 # Barrel export
│   └── AppProviders.tsx         # ThemeProvider + CssBaseline + BrowserRouter
│
├── routes/                      # Routing configuration
│   ├── index.ts                 # Barrel export
│   └── AppRoutes.tsx            # Route definitions — layout + pages
│
├── layouts/                     # Page shell layouts
│   ├── index.ts                 # Barrel export
│   └── DashboardLayout.tsx      # Sidebar + Header + <Outlet /> + GrainOverlay
│
├── pages/                       # Top-level route pages
│   ├── index.ts                 # Barrel export
│   ├── DashboardPage.tsx        # Summary cards + charts + recent transactions
│   ├── TransactionsPage.tsx     # Filters + table + add/edit form (admin)
│   └── InsightsPage.tsx         # Insight cards + monthly comparison chart
│
└── components/                  # Reusable UI components
    ├── ui/                      # Design system primitives
    │   ├── index.ts             # Barrel export
    │   ├── TiltCard.tsx         # 3D tilt card (Framer Motion mouse tracking)
    │   ├── RevealSection.tsx    # Scroll-triggered reveal animation
    │   ├── GrainOverlay.tsx     # Film grain texture overlay
    │   ├── EmptyState.tsx       # No-data placeholder
    │   └── LoadingSkeleton.tsx  # MUI Skeleton loading states
    │
    ├── common/                  # Shared components used across pages
    │   ├── index.ts             # Barrel export
    │   ├── SearchInput.tsx      # Debounced search field
    │   └── CategoryChip.tsx     # Color-coded category label
    │
    ├── cards/                   # Card components
    │   ├── index.ts             # Barrel export
    │   ├── SummaryCard.tsx      # Balance/Income/Expense metric card
    │   └── InsightCard.tsx      # Individual insight display
    │
    ├── charts/                  # Data visualization components
    │   ├── index.ts             # Barrel export
    │   ├── BalanceTrendChart.tsx       # Area chart — balance over time
    │   ├── SpendingBreakdownChart.tsx  # Pie/donut — spending by category
    │   └── MonthlyComparisonChart.tsx  # Bar chart — income vs expenses
    │
    ├── transactions/            # Transaction-specific components
    │   ├── index.ts             # Barrel export
    │   ├── TransactionTable.tsx    # MUI Table with sortable columns
    │   ├── TransactionFilters.tsx  # Filter bar (category, type, date, search)
    │   ├── TransactionForm.tsx     # Add/Edit dialog (admin only)
    │   └── TransactionRow.tsx      # Single table row with actions
    │
    ├── insights/                # Insight-specific components
    │   ├── index.ts             # Barrel export
    │   └── InsightsList.tsx     # Grid of InsightCards
    │
    └── layout/                  # Layout-specific components
        ├── index.ts             # Barrel export
        ├── Sidebar.tsx          # Navigation drawer (responsive)
        ├── Header.tsx           # Top app bar with title + role badge
        └── RoleSwitcher.tsx     # Admin/Viewer role toggle
```

---

## Import Conventions

```ts
// Always use barrel exports for clean imports:
import { SummaryCard } from '@/components/cards';
import { useTransactionStore } from '@/store';
import { COLORS } from '@/constants';
import { formatCurrency } from '@/utils';
import type { Transaction } from '@/types';
```

---

## Key Architectural Decisions

1. **Zustand over Context** — simpler API, no provider nesting, built-in selectors
2. **Barrel exports everywhere** — every folder has an `index.ts` for clean imports
3. **Separation of concerns** — data (mock), types, constants, hooks, store, components are all isolated
4. **File headers** — every file starts with a JSDoc comment describing its purpose and contents
5. **CSS Variables + MUI Theme** — design tokens live in both CSS (runtime) and TS (type-safe)
6. **Framer Motion for all animation** — no raw CSS transitions for 3D/scroll effects
