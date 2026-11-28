# Travelo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Travelo — a production-ready, ultra-fast currency converter web app with Next.js 15, TypeScript, Tailwind CSS, and Lucide React, deployed on Vercel with zero-config readiness.

**Architecture:** Next.js App Router with React Server Components by default. Server Component fetches rates from Frankfurter.dev with `revalidate: 3600`, passes to client-side `CurrencyConverter` that does instant calculation, persists to `localStorage`, and shows offline badge. Feature-based structure under `src/features/currency/` for future extensibility. Config-driven Navbar from `src/config/navigation.ts`.

**Tech Stack:** Next.js 15 (App Router), TypeScript (strict), Tailwind CSS v4, Lucide React, next/font/google (Plus Jakarta Sans, Inter, JetBrains Mono), Frankfurter.dev API (keyless), Vercel (vercel.ts config).

**Spec:** `docs/superpowers/specs/2026-11-28-travelo-design.md`

---

## Global Constraints

- Node.js 26 LTS (Vercel default)
- TypeScript strict mode, ESM
- Tailwind CSS v4 with CSS variables for theme
- All numeric displays use `tabular-nums` via JetBrains Mono
- Zero TypeScript errors, zero ESLint warnings
- `next build` must pass cleanly
- Package manager: npm (lockfile committed)
- No external API keys required (Frankfurter.dev is keyless)
- Mobile-first, max-w-3xl centered container
- Design tokens: Alabaster `#FAFAFA`, White cards, Zinc-200 borders, Slate-900 ink, Emerald-600 accents

---

## Review Focus

| Input / Condition | Expected Behavior |
|-------------------|-------------------|
| Frankfurter.dev API unreachable | App loads with static fallback rates, no crash, shows cached/offline indicator |
| Browser offline (`navigator.onLine === false`) | Shows subtle "Cached offline rate" badge, uses last rates from localStorage |
| User types in amount input | Instant conversion (zero network delay), tabular-nums prevent digit shifting |
| 150+ currency dropdown search | Filters by code, name, symbol; keyboard navigable (Arrows, Enter, Escape) |
| Swap button clicked | Smooth CSS rotation transition, from/to currencies swap, amounts recalculate |
| Pinboard add/remove | Up to 3 pinned targets, each shows converted amount, syncs with main converter |
| Quick amount grid (1/5/10/25/50/100/500/1000) | Shows both directions (From→To and To→From), updates instantly |
| localStorage persistence | Last rates + last currency pair survive refresh, 24h TTL for rates |
| Vercel deployment | Zero-config via vercel.ts, builds successfully, static assets cached |
| SEO metadata | Proper title, description, OG tags, sitemap.xml, robots.txt |

---

## File Structure Map

```
travelo/
├── .github/workflows/ci.yml          # Optional CI (Task 18)
├── public/                           # Static assets
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout, fonts, metadata, Navbar (Task 5)
│   │   ├── page.tsx                  # Server Component: fetch rates, render Converter (Task 6)
│   │   ├── sitemap.ts                # Dynamic sitemap (Task 15)
│   │   ├── robots.ts                 # Robots.txt (Task 15)
│   │   └── globals.css               # Tailwind v4 + CSS variables (Task 4)
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx            # Config-driven nav (Task 7)
│   │   └── ui/
│   │       ├── Button.tsx            # Reusable button (Task 8)
│   │       ├── Dropdown.tsx          # Searchable dropdown primitive (Task 9)
│   │       └── index.ts              # Barrel exports
│   ├── config/
│   │   └── navigation.ts             # Navigation config array (Task 3)
│   ├── features/
│   │   └── currency/
│   │       ├── components/
│   │       │   ├── CurrencyConverter.tsx      # Main client orchestrator (Task 11)
│   │       │   ├── CurrencySelector.tsx       # Searchable dropdown (Task 10)
│   │       │   ├── QuickAmountGrid.tsx        # 8 denominations grid (Task 12)
│   │       │   ├── Pinboard.tsx               # Up to 3 pinned targets (Task 13)
│   │       │   └── OfflineBadge.tsx           # Offline indicator (Task 14)
│   │       ├── hooks/
│   │       │   ├── useCurrencyConversion.ts   # Core conversion + localStorage (Task 11)
│   │       │   └── useLocalStorage.ts         # Generic localStorage hook (Task 11)
│   │       ├── lib/
│   │       │   ├── conversion.ts              # Pure math functions (Task 2)
│   │       │   ├── currency-meta.ts           # 150+ currency definitions (Task 1)
│   │       │   └── rates-fallback.ts          # Static fallback rates (Task 2)
│   │       └── types.ts                       # TypeScript interfaces (Task 1)
│   ├── lib/
│   │   ├── fetch-rates.ts         # Server fetch + fallback merge (Task 6)
│   │   └── utils.ts               # cn(), formatNumber() (Task 4)
│   └── styles/
│       └── theme.css              # CSS custom properties (Task 4)
├── vercel.ts                       # Vercel TypeScript config (Task 16)
├── next.config.ts                  # Next.js config (Task 4)
├── tailwind.config.ts              # Tailwind v4 config (Task 4)
├── tsconfig.json                   # TypeScript config (Task 4)
├── package.json                    # Dependencies (Task 0)
├── .gitignore                      # Git ignore (Task 0)
├── .env.example                    # Empty template (Task 0)
└── README.md                       # Setup + deploy commands (Task 17)
```

---

## Task Breakdown

### Task 0: Project Scaffold & Configuration

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `tailwind.config.ts` (minimal, v4 uses CSS-first)
- Create: `.gitignore`
- Create: `.env.example`
- Create: `src/app/globals.css`
- Create: `src/lib/utils.ts`

**Interfaces:**
- Produces: Project config, utility functions, global styles

- [ ] **Step 1: Create `package.json` with exact dependencies**

```json
{
  "name": "travelo",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "15.0.0",
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "lucide-react": "^0.460.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.0"
  },
  "devDependencies": {
    "@types/node": "22.0.0",
    "@types/react": "19.0.0",
    "@types/react-dom": "19.0.0",
    "typescript": "5.6.0",
    "eslint": "9.0.0",
    "eslint-config-next": "15.0.0",
    "tailwindcss": "4.0.0",
    "@tailwindcss/postcss": "4.0.0",
    "postcss": "8.4.0"
  },
  "engines": { "node": ">=22.0.0" }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "preserve",
    "strict": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "paths": {
      "@/*": ["./src/*"]
    },
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.ts`**

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'flagcdn.com' },
      { protocol: 'https', hostname: 'flagsapi.com' },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 4: Create `.gitignore`**

```gitignore
# dependencies
node_modules
.pnp
.pnp.js

# testing
coverage

# next.js
.next/
out/
build

# production
dist

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
```

- [ ] **Step 5: Create `.env.example`** (empty - keyless)

```bash
# Travelo uses Frankfurter.dev (keyless) - no API keys required
# Add any future keys here
```

- [ ] **Step 6: Create `src/lib/utils.ts`**

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(value);
}
```

- [ ] **Step 7: Create `src/app/globals.css` with Tailwind v4 + CSS variables**

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  /* Travelo Design Tokens */
  --bg: #FAFAFA;
  --card: #FFFFFF;
  --border: #E4E4E7;
  --ink: #0F172A;
  --ink-muted: #64748B;
  --accent: #059669;
  --accent-hover: #047857;
  --focus: #059669;
  --radius: 0.75rem;
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  
  /* Font families */
  --font-heading: 'Plus Jakarta Sans', sans-serif;
  --font-ui: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

@theme inline {
  --color-bg: var(--bg);
  --color-card: var(--card);
  --color-border: var(--border);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-focus: var(--focus);
  --radius: var(--radius);
  --shadow: var(--shadow);
  --shadow-lg: var(--shadow-lg);
  --font-heading: var(--font-heading);
  --font-ui: var(--font-ui);
  --font-mono: var(--font-mono);
}

* {
  box-sizing: border-box;
}

html {
  font-family: var(--font-ui);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: var(--bg);
  color: var(--ink);
  font-family: var(--font-ui);
}

/* Tabular numbers for all numeric displays */
.tabular-nums {
  font-variant-numeric: tabular-nums;
  font-family: var(--font-mono);
}

/* Focus visible for accessibility */
:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--ink-muted);
}
```

- [ ] **Step 8: Run `npm install` and verify no errors**

Run: `npm install`
Expected: All dependencies installed, no peer dependency warnings

- [ ] **Step 9: Commit**

```bash
git add .
git commit -m "chore: scaffold Travelo project with config, deps, global styles"
```

---

### Task 1: Currency Metadata — 150+ Currencies

**Files:**
- Create: `src/features/currency/types.ts`
- Create: `src/features/currency/lib/currency-meta.ts`

**Interfaces:**
- Produces: `Currency` type, `CURRENCIES` array, `CURRENCY_MAP` lookup, `getCurrency(code)` function

- [ ] **Step 1: Create `src/features/currency/types.ts`**

```ts
export interface Currency {
  code: string;
  name: string;
  flag: string;        // Emoji flag or CDN URL
  symbol: string;
  decimals: number;    // 0, 2, or 3
}

export interface ExchangeRates {
  base: string;
  date: string;
  rates: Record<string, number>;
  source: 'api' | 'fallback' | 'cache';
  fetchedAt: number;
}

export interface ConversionResult {
  fromAmount: number;
  fromCurrency: string;
  toAmount: number;
  toCurrency: string;
  rate: number;
  invertedRate: number;
  source: 'api' | 'fallback' | 'cache';
}
```

- [ ] **Step 2: Create `src/features/currency/lib/currency-meta.ts` with 150+ currencies**

```ts
import type { Currency } from '../types';

export const CURRENCIES: Currency[] = [
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', symbol: 'د.إ', decimals: 2 },
  { code: 'AFN', name: 'Afghan Afghani', flag: '🇦🇫', symbol: '؋', decimals: 2 },
  { code: 'ALL', name: 'Albanian Lek', flag: '🇦🇱', symbol: 'L', decimals: 2 },
  { code: 'AMD', name: 'Armenian Dram', flag: '🇦🇲', symbol: '֏', decimals: 2 },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', flag: '🇨🇼', symbol: 'ƒ', decimals: 2 },
  { code: 'AOA', name: 'Angolan Kwanza', flag: '🇦🇴', symbol: 'Kz', decimals: 2 },
  { code: 'ARS', name: 'Argentine Peso', flag: '🇦🇷', symbol: '$', decimals: 2 },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$', decimals: 2 },
  { code: 'AWG', name: 'Aruban Florin', flag: '🇦🇼', symbol: 'ƒ', decimals: 2 },
  { code: 'AZN', name: 'Azerbaijani Manat', flag: '🇦🇿', symbol: '₼', decimals: 2 },
  { code: 'BAM', name: 'Bosnia-Herzegovina Convertible Mark', flag: '🇧🇦', symbol: 'KM', decimals: 2 },
  { code: 'BBD', name: 'Barbadian Dollar', flag: '🇧🇧', symbol: 'Bds$', decimals: 2 },
  { code: 'BDT', name: 'Bangladeshi Taka', flag: '🇧🇩', symbol: '৳', decimals: 2 },
  { code: 'BGN', name: 'Bulgarian Lev', flag: '🇧🇬', symbol: 'лв', decimals: 2 },
  { code: 'BHD', name: 'Bahraini Dinar', flag: '🇧🇭', symbol: '.د.ب', decimals: 3 },
  { code: 'BIF', name: 'Burundian Franc', flag: '🇧🇮', symbol: 'FBu', decimals: 0 },
  { code: 'BMD', name: 'Bermudian Dollar', flag: '🇧🇲', symbol: '$', decimals: 2 },
  { code: 'BND', name: 'Brunei Dollar', flag: '🇧🇳', symbol: 'B$', decimals: 2 },
  { code: 'BOB', name: 'Bolivian Boliviano', flag: '🇧🇴', symbol: 'Bs.', decimals: 2 },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷', symbol: 'R$', decimals: 2 },
  { code: 'BSD', name: 'Bahamian Dollar', flag: '🇧🇸', symbol: '$', decimals: 2 },
  { code: 'BTC', name: 'Bitcoin', flag: '₿', symbol: '₿', decimals: 8 },
  { code: 'BTN', name: 'Bhutanese Ngultrum', flag: '🇧🇹', symbol: 'Nu.', decimals: 2 },
  { code: 'BWP', name: 'Botswana Pula', flag: '🇧🇼', symbol: 'P', decimals: 2 },
  { code: 'BYN', name: 'Belarusian Ruble', flag: '🇧🇾', symbol: 'Br', decimals: 2 },
  { code: 'BZD', name: 'Belize Dollar', flag: '🇧🇿', symbol: 'BZ$', decimals: 2 },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'CA$', decimals: 2 },
  { code: 'CDF', name: 'Congolese Franc', flag: '🇨🇩', symbol: 'FC', decimals: 2 },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF', decimals: 2 },
  { code: 'CLF', name: 'Chilean Unit of Account (UF)', flag: '🇨🇱', symbol: 'UF', decimals: 2 },
  { code: 'CLP', name: 'Chilean Peso', flag: '🇨🇱', symbol: '$', decimals: 0 },
  { code: 'CNH', name: 'Chinese Yuan (Offshore)', flag: '🇨🇳', symbol: '¥', decimals: 2 },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥', decimals: 2 },
  { code: 'COP', name: 'Colombian Peso', flag: '🇨🇴', symbol: '$', decimals: 0 },
  { code: 'CRC', name: 'Costa Rican Colón', flag: '🇨🇷', symbol: '₡', decimals: 2 },
  { code: 'CUC', name: 'Cuban Convertible Peso', flag: '🇨🇺', symbol: '$', decimals: 2 },
  { code: 'CUP', name: 'Cuban Peso', flag: '🇨🇺', symbol: '$', decimals: 2 },
  { code: 'CVE', name: 'Cape Verdean Escudo', flag: '🇨🇻', symbol: '$', decimals: 2 },
  { code: 'CZK', name: 'Czech Koruna', flag: '🇨🇿', symbol: 'Kč', decimals: 2 },
  { code: 'DJF', name: 'Djiboutian Franc', flag: '🇩🇯', symbol: 'Fdj', decimals: 0 },
  { code: 'DKK', name: 'Danish Krone', flag: '🇩🇰', symbol: 'kr', decimals: 2 },
  { code: 'DOP', name: 'Dominican Peso', flag: '🇩🇴', symbol: 'RD$', decimals: 2 },
  { code: 'DZD', name: 'Algerian Dinar', flag: '🇩🇿', symbol: 'د.ج', decimals: 2 },
  { code: 'EGP', name: 'Egyptian Pound', flag: '🇪🇬', symbol: 'E£', decimals: 2 },
  { code: 'ERN', name: 'Eritrean Nakfa', flag: '🇪🇷', symbol: 'Nfk', decimals: 2 },
  { code: 'ETB', name: 'Ethiopian Birr', flag: '🇪🇹', symbol: 'Br', decimals: 2 },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€', decimals: 2 },
  { code: 'FJD', name: 'Fijian Dollar', flag: '🇫🇯', symbol: 'FJ$', decimals: 2 },
  { code: 'FKP', name: 'Falkland Islands Pound', flag: '🇫🇰', symbol: '£', decimals: 2 },
  { code: 'GBP', name: 'British Pound Sterling', flag: '🇬🇧', symbol: '£', decimals: 2 },
  { code: 'GEL', name: 'Georgian Lari', flag: '🇬🇪', symbol: '₾', decimals: 2 },
  { code: 'GGP', name: 'Guernsey Pound', flag: '🇬🇬', symbol: '£', decimals: 2 },
  { code: 'GHS', name: 'Ghanaian Cedi', flag: '🇬🇭', symbol: '₵', decimals: 2 },
  { code: 'GIP', name: 'Gibraltar Pound', flag: '🇬🇮', symbol: '£', decimals: 2 },
  { code: 'GMD', name: 'Gambian Dalasi', flag: '🇬🇲', symbol: 'D', decimals: 2 },
  { code: 'GNF', name: 'Guinean Franc', flag: '🇬🇳', symbol: 'FG', decimals: 0 },
  { code: 'GTQ', name: 'Guatemalan Quetzal', flag: '🇬🇹', symbol: 'Q', decimals: 2 },
  { code: 'GYD', name: 'Guyanese Dollar', flag: '🇬🇾', symbol: 'GY$', decimals: 2 },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰', symbol: 'HK$', decimals: 2 },
  { code: 'HNL', name: 'Honduran Lempira', flag: '🇭🇳', symbol: 'L', decimals: 2 },
  { code: 'HRK', name: 'Croatian Kuna', flag: '🇭🇷', symbol: 'kn', decimals: 2 },
  { code: 'HTG', name: 'Haitian Gourde', flag: '🇭🇹', symbol: 'G', decimals: 2 },
  { code: 'HUF', name: 'Hungarian Forint', flag: '🇭🇺', symbol: 'Ft', decimals: 0 },
  { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩', symbol: 'Rp', decimals: 0 },
  { code: 'ILS', name: 'Israeli New Shekel', flag: '🇮🇱', symbol: '₪', decimals: 2 },
  { code: 'IMP', name: 'Isle of Man Pound', flag: '🇮🇲', symbol: '£', decimals: 2 },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹', decimals: 2 },
  { code: 'IQD', name: 'Iraqi Dinar', flag: '🇮🇶', symbol: 'ع.د', decimals: 3 },
  { code: 'IRR', name: 'Iranian Rial', flag: '🇮🇷', symbol: '﷼', decimals: 0 },
  { code: 'ISK', name: 'Icelandic Króna', flag: '🇮🇸', symbol: 'kr', decimals: 0 },
  { code: 'JEP', name: 'Jersey Pound', flag: '🇯🇪', symbol: '£', decimals: 2 },
  { code: 'JMD', name: 'Jamaican Dollar', flag: '🇯🇲', symbol: 'J$', decimals: 2 },
  { code: 'JOD', name: 'Jordanian Dinar', flag: '🇯🇴', symbol: 'JD', decimals: 3 },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥', decimals: 0 },
  { code: 'KES', name: 'Kenyan Shilling', flag: '🇰🇪', symbol: 'KSh', decimals: 2 },
  { code: 'KGS', name: 'Kyrgystani Som', flag: '🇰🇬', symbol: 'с', decimals: 2 },
  { code: 'KHR', name: 'Cambodian Riel', flag: '🇰🇭', symbol: '៛', decimals: 0 },
  { code: 'KMF', name: 'Comorian Franc', flag: '🇰🇲', symbol: 'CF', decimals: 0 },
  { code: 'KPW', name: 'North Korean Won', flag: '🇰🇵', symbol: '₩', decimals: 0 },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷', symbol: '₩', decimals: 0 },
  { code: 'KWD', name: 'Kuwaiti Dinar', flag: '🇰🇼', symbol: 'د.ك', decimals: 3 },
  { code: 'KYD', name: 'Cayman Islands Dollar', flag: '🇰🇾', symbol: 'CI$', decimals: 2 },
  { code: 'KZT', name: 'Kazakhstani Tenge', flag: '🇰🇿', symbol: '₸', decimals: 2 },
  { code: 'LAK', name: 'Lao Kip', flag: '🇱🇦', symbol: '₭', decimals: 0 },
  { code: 'LBP', name: 'Lebanese Pound', flag: '🇱🇧', symbol: 'ل.ل', decimals: 0 },
  { code: 'LKR', name: 'Sri Lankan Rupee', flag: '🇱🇰', symbol: 'Rs', decimals: 2 },
  { code: 'LRD', name: 'Liberian Dollar', flag: '🇱🇷', symbol: 'L$', decimals: 2 },
  { code: 'LSL', name: 'Lesotho Loti', flag: '🇱🇸', symbol: 'L', decimals: 2 },
  { code: 'LYD', name: 'Libyan Dinar', flag: '🇱🇾', symbol: 'LD', decimals: 3 },
  { code: 'MAD', name: 'Moroccan Dirham', flag: '🇲🇦', symbol: 'د.م.', decimals: 2 },
  { code: 'MDL', name: 'Moldovan Leu', flag: '🇲🇩', symbol: 'L', decimals: 2 },
  { code: 'MGA', name: 'Malagasy Ariary', flag: '🇲🇬', symbol: 'Ar', decimals: 0 },
  { code: 'MKD', name: 'Macedonian Denar', flag: '🇲🇰', symbol: 'ден', decimals: 2 },
  { code: 'MMK', name: 'Myanmar Kyat', flag: '🇲🇲', symbol: 'K', decimals: 0 },
  { code: 'MNT', name: 'Mongolian Tugrik', flag: '🇲🇳', symbol: '₮', decimals: 0 },
  { code: 'MOP', name: 'Macanese Pataca', flag: '🇲🇴', symbol: 'MOP$', decimals: 2 },
  { code: 'MRU', name: 'Mauritanian Ouguiya', flag: '🇲🇷', symbol: 'UM', decimals: 2 },
  { code: 'MUR', name: 'Mauritian Rupee', flag: '🇲🇺', symbol: '₨', decimals: 2 },
  { code: 'MVR', name: 'Maldivian Rufiyaa', flag: '🇲🇻', symbol: 'Rf', decimals: 2 },
  { code: 'MWK', name: 'Malawian Kwacha', flag: '🇲🇼', symbol: 'MK', decimals: 2 },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', symbol: 'MX$', decimals: 2 },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', symbol: 'RM', decimals: 2 },
  { code: 'MZN', name: 'Mozambican Metical', flag: '🇲🇿', symbol: 'MT', decimals: 2 },
  { code: 'NAD', name: 'Namibian Dollar', flag: '🇳🇦', symbol: 'N$', decimals: 2 },
  { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬', symbol: '₦', decimals: 2 },
  { code: 'NIO', name: 'Nicaraguan Córdoba', flag: '🇳🇮', symbol: 'C$', decimals: 2 },
  { code: 'NOK', name: 'Norwegian Krone', flag: '🇳🇴', symbol: 'kr', decimals: 2 },
  { code: 'NPR', name: 'Nepalese Rupee', flag: '🇳🇵', symbol: 'Rs', decimals: 2 },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿', symbol: 'NZ$', decimals: 2 },
  { code: 'OMR', name: 'Omani Rial', flag: '🇴🇲', symbol: 'ر.ع.', decimals: 3 },
  { code: 'PAB', name: 'Panamanian Balboa', flag: '🇵🇦', symbol: 'B/.', decimals: 2 },
  { code: 'PEN', name: 'Peruvian Sol', flag: '🇵🇪', symbol: 'S/', decimals: 2 },
  { code: 'PGK', name: 'Papua New Guinean Kina', flag: '🇵🇬', symbol: 'K', decimals: 2 },
  { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭', symbol: '₱', decimals: 2 },
  { code: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰', symbol: 'Rs', decimals: 2 },
  { code: 'PLN', name: 'Polish Zloty', flag: '🇵🇱', symbol: 'zł', decimals: 2 },
  { code: 'PYG', name: 'Paraguayan Guarani', flag: '🇵🇾', symbol: '₲', decimals: 0 },
  { code: 'QAR', name: 'Qatari Riyal', flag: '🇶🇦', symbol: 'ر.ق', decimals: 2 },
  { code: 'RON', name: 'Romanian Leu', flag: '🇷🇴', symbol: 'lei', decimals: 2 },
  { code: 'RSD', name: 'Serbian Dinar', flag: '🇷🇸', symbol: 'дин.', decimals: 0 },
  { code: 'RUB', name: 'Russian Ruble', flag: '🇷🇺', symbol: '₽', decimals: 2 },
  { code: 'RWF', name: 'Rwandan Franc', flag: '🇷🇼', symbol: 'RF', decimals: 0 },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', symbol: 'ر.س', decimals: 2 },
  { code: 'SBD', name: 'Solomon Islands Dollar', flag: '🇸🇧', symbol: 'SI$', decimals: 2 },
  { code: 'SCR', name: 'Seychellois Rupee', flag: '🇸🇨', symbol: 'Rs', decimals: 2 },
  { code: 'SDG', name: 'Sudanese Pound', flag: '🇸🇩', symbol: 'ج.س.', decimals: 2 },
  { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪', symbol: 'kr', decimals: 2 },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', symbol: 'S$', decimals: 2 },
  { code: 'SHP', name: 'Saint Helena Pound', flag: '🇸🇭', symbol: '£', decimals: 2 },
  { code: 'SLE', name: 'Sierra Leonean Leone', flag: '🇸🇱', symbol: 'Le', decimals: 2 },
  { code: 'SLL', name: 'Sierra Leonean Leone (Old)', flag: '🇸🇱', symbol: 'Le', decimals: 0 },
  { code: 'SOS', name: 'Somali Shilling', flag: '🇸🇴', symbol: 'Sh', decimals: 0 },
  { code: 'SRD', name: 'Surinamese Dollar', flag: '🇸🇷', symbol: '$', decimals: 2 },
  { code: 'SSP', name: 'South Sudanese Pound', flag: '🇸🇸', symbol: '£', decimals: 2 },
  { code: 'STN', name: 'São Tomé and Príncipe Dobra', flag: '🇸🇹', symbol: 'Db', decimals: 2 },
  { code: 'SVC', name: 'Salvadoran Colón', flag: '🇸🇻', symbol: '$', decimals: 2 },
  { code: 'SYP', name: 'Syrian Pound', flag: '🇸🇾', symbol: '£', decimals: 0 },
  { code: 'SZL', name: 'Swazi Lilangeni', flag: '🇸🇿', symbol: 'L', decimals: 2 },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭', symbol: '฿', decimals: 2 },
  { code: 'TJS', name: 'Tajikistani Somoni', flag: '🇹🇯', symbol: 'SM', decimals: 2 },
  { code: 'TMT', name: 'Turkmenistani Manat', flag: '🇹🇲', symbol: 'T', decimals: 2 },
  { code: 'TND', name: 'Tunisian Dinar', flag: '🇹🇳', symbol: 'د.ت', decimals: 3 },
  { code: 'TOP', name: 'Tongan Paʻanga', flag: '🇹🇴', symbol: 'T$', decimals: 2 },
  { code: 'TRY', name: 'Turkish Lira', flag: '🇹🇷', symbol: '₺', decimals: 2 },
  { code: 'TTD', name: 'Trinidad and Tobago Dollar', flag: '🇹🇹', symbol: 'TT$', decimals: 2 },
  { code: 'TWD', name: 'New Taiwan Dollar', flag: '🇹🇼', symbol: 'NT$', decimals: 2 },
  { code: 'TZS', name: 'Tanzanian Shilling', flag: '🇹🇿', symbol: 'TSh', decimals: 2 },
  { code: 'UAH', name: 'Ukrainian Hryvnia', flag: '🇺🇦', symbol: '₴', decimals: 2 },
  { code: 'UGX', name: 'Ugandan Shilling', flag: '🇺🇬', symbol: 'USh', decimals: 0 },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', symbol: '$', decimals: 2 },
  { code: 'UYU', name: 'Uruguayan Peso', flag: '🇺🇾', symbol: '$U', decimals: 2 },
  { code: 'UZS', name: 'Uzbekistani Som', flag: '🇺🇿', symbol: 'so\'m', decimals: 0 },
  { code: 'VES', name: 'Venezuelan Bolívar Soberano', flag: '🇻🇪', symbol: 'Bs.', decimals: 2 },
  { code: 'VND', name: 'Vietnamese Dong', flag: '🇻🇳', symbol: '₫', decimals: 0 },
  { code: 'VUV', name: 'Vanuatu Vatu', flag: '🇻🇺', symbol: 'VT', decimals: 0 },
  { code: 'WST', name: 'Samoan Tala', flag: '🇼🇸', symbol: 'WS$', decimals: 2 },
  { code: 'XAF', name: 'Central African CFA Franc', flag: '🇨🇫', symbol: 'FCFA', decimals: 0 },
  { code: 'XCD', name: 'East Caribbean Dollar', flag: '🇦🇬', symbol: 'EC$', decimals: 2 },
  { code: 'XDR', name: 'Special Drawing Rights', flag: '🌐', symbol: 'SDR', decimals: 2 },
  { code: 'XOF', name: 'West African CFA Franc', flag: '🇸🇳', symbol: 'CFA', decimals: 0 },
  { code: 'XPF', name: 'CFP Franc', flag: '🇵🇫', symbol: '₣', decimals: 0 },
  { code: 'YER', name: 'Yemeni Rial', flag: '🇾🇪', symbol: '﷼', decimals: 0 },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦', symbol: 'R', decimals: 2 },
  { code: 'ZMW', name: 'Zambian Kwacha', flag: '🇿🇲', symbol: 'ZK', decimals: 2 },
  { code: 'ZWL', name: 'Zimbabwean Dollar', flag: '🇿🇼', symbol: '$', decimals: 2 },
];

export const CURRENCY_MAP: Record<string, Currency> = Object.fromEntries(
  CURRENCIES.map(c => [c.code, c])
);

export function getCurrency(code: string): Currency | undefined {
  return CURRENCY_MAP[code.toUpperCase()];
}

export function getCurrencyCodes(): string[] {
  return CURRENCIES.map(c => c.code);
}

export const MAJOR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY', 'INR', 'BRL', 'MXN', 'SGD', 'HKD', 'KRW', 'SEK', 'NOK', 'DKK', 'PLN', 'THB', 'IDR', 'MYR', 'PHP', 'CZK', 'HUF', 'ILS', 'CLP', 'ZAR', 'TRY', 'AED', 'SAR', 'QAR', 'KWD', 'BHD', 'OMR', 'JOD', 'EGP', 'NGN', 'KES', 'GHS', 'TZS', 'UGX', 'XOF', 'XAF'];
```

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS, no TypeScript errors

- [ ] **Step 4: Commit**

```bash
git add src/features/currency/types.ts src/features/currency/lib/currency-meta.ts
git commit -m "feat(currency): add 150+ currency metadata with flags, symbols, decimals"
```

---

### Task 2: Conversion Logic & Fallback Rates

**Files:**
- Create: `src/features/currency/lib/conversion.ts`
- Create: `src/features/currency/lib/rates-fallback.ts`

**Interfaces:**
- Consumes: `Currency` type, `CURRENCY_MAP` from Task 1
- Produces: `convert()`, `invertRate()`, `getFallbackRates()` functions

- [ ] **Step 1: Create `src/features/currency/lib/conversion.ts`**

```ts
import type { ConversionResult, ExchangeRates } from '../types';
import { getCurrency } from './currency-meta';

/**
 * Convert amount from one currency to another using exchange rates.
 * Uses base currency (usually EUR) as pivot for cross-rate calculation.
 */
export function convert(
  amount: number,
  fromCode: string,
  toCode: string,
  rates: ExchangeRates
): ConversionResult {
  const fromRate = rates.rates[fromCode];
  const toRate = rates.rates[toCode];
  
  if (!fromRate || !toRate) {
    throw new Error(`Missing rate for ${fromCode} or ${toCode}`);
  }

  // Convert from -> base -> to
  const baseAmount = amount / fromRate;
  const toAmount = baseAmount * toRate;
  const rate = toRate / fromRate;
  const invertedRate = fromRate / toRate;

  const fromCurrency = getCurrency(fromCode);
  const toCurrency = getCurrency(toCode);
  const decimals = toCurrency?.decimals ?? 2;

  return {
    fromAmount: amount,
    fromCurrency: fromCode,
    toAmount: Number(toAmount.toFixed(decimals)),
    toCurrency: toCode,
    rate: Number(rate.toFixed(6)),
    invertedRate: Number(invertedRate.toFixed(6)),
    source: rates.source,
  };
}

/**
 * Invert a rate (1/rate)
 */
export function invertRate(rate: number): number {
  return rate === 0 ? 0 : 1 / rate;
}

/**
 * Get rate between two currencies from rates object
 */
export function getRate(fromCode: string, toCode: string, rates: ExchangeRates): number {
  const fromRate = rates.rates[fromCode];
  const toRate = rates.rates[toCode];
  
  if (!fromRate || !toRate) return 0;
  return toRate / fromRate;
}

/**
 * Format amount for display with currency's decimal places
 */
export function formatAmount(amount: number, currencyCode: string): string {
  const currency = getCurrency(currencyCode);
  const decimals = currency?.decimals ?? 2;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
```

- [ ] **Step 2: Create `src/features/currency/lib/rates-fallback.ts`**

```ts
import type { ExchangeRates } from '../types';

/**
 * Static fallback rates (base: EUR) — updated periodically.
 * Source: ECB reference rates, approximated for offline resilience.
 * Last updated: 2026-11-28
 */
export const FALLBACK_RATES: Record<string, number> = {
  AED: 3.998, AFN: 77.24, ALL: 97.21, AMD: 425.5, ANG: 1.949, AOA: 975.4,
  ARS: 1065.2, AUD: 1.643, AWG: 1.993, AZN: 1.859, BAM: 1.955, BBD: 2.237,
  BDT: 128.7, BGN: 1.955, BHD: 0.416, BIF: 3228.0, BMD: 1.066, BND: 1.435,
  BOB: 7.337, BRL: 5.987, BSD: 1.066, BTC: 0.000023, BTN: 91.67, BWP: 14.56,
  BYN: 3.456, BZD: 2.144, CAD: 1.485, CDF: 3100.0, CHF: 0.939, CLF: 0.036,
  CLP: 1045.0, CNH: 7.892, CNY: 7.878, COP: 4680.0, CRC: 558.4, CUC: 1.066,
  CUP: 28.32, CVE: 112.3, CZK: 25.18, DJF: 189.6, DKK: 7.458, DOP: 65.43,
  DZD: 148.6, EGP: 52.85, ERN: 16.83, ETB: 141.2, EUR: 1.0, FJD: 2.438,
  FKP: 0.831, GBP: 0.831, GEL: 2.945, GGP: 0.831, GHS: 16.56, GIP: 0.831,
  GMD: 75.32, GNF: 9250.0, GTQ: 8.287, GYD: 222.3, HKD: 8.317, HNL: 27.75,
  HRK: 7.534, HTG: 141.8, HUF: 395.8, IDR: 16900.0, ILS: 3.962, IMP: 0.831,
  INR: 91.67, IQD: 1395.0, IRR: 44800.0, ISK: 148.2, JEP: 0.831, JMD: 168.4,
  JOD: 0.754, JPY: 164.8, KES: 137.8, KGS: 94.32, KHR: 4380.0, KMF: 494.2,
  KPW: 950.0, KRW: 1462.0, KWD: 0.325, KYD: 0.887, KZT: 528.4, LAK: 23500.0,
  LBP: 95000.0, LKR: 325.6, LRD: 205.4, LSL: 19.52, LYD: 5.238, MAD: 10.74,
  MDL: 19.68, MGA: 4950.0, MKD: 61.58, MMK: 2300.0, MNT: 3700.0, MOP: 8.558,
  MRU: 42.45, MUR: 49.87, MVR: 16.54, MWK: 1850.0, MXN: 21.85, MYR: 4.662,
  MZN: 68.94, NAD: 19.52, NGN: 1780.0, NIO: 39.62, NOK: 11.56, NPR: 146.8,
  NZD: 1.812, OMR: 0.410, PAB: 1.066, PEN: 4.045, PGK: 4.012, PHP: 61.23,
  PKR: 296.8, PLN: 4.302, PYG: 8450.0, QAR: 3.885, RON: 4.973, RSD: 117.1,
  RUB: 98.54, RWF: 1480.0, SAR: 4.000, SBD: 8.895, SCR: 14.56, SDG: 640.0,
  SEK: 11.26, SGD: 1.435, SHP: 0.831, SLE: 24.58, SLL: 24580.0, SOS: 602.0,
  SRD: 38.54, SSP: 1350.0, STN: 24.58, SVC: 9.302, SYP: 13500.0, SZL: 19.52,
  THB: 36.82, TJS: 11.56, TMT: 3.792, TND: 3.398, TOP: 2.562, TRY: 36.45,
  TTD: 7.228, TWD: 34.78, TZS: 2850.0, UAH: 44.52, UGX: 4050.0, USD: 1.066,
  UYU: 43.56, UZS: 13500.0, VES: 38.50, VND: 27300.0, VUV: 132.4, WST: 2.945,
  XAF: 655.9, XCD: 2.880, XDR: 0.791, XOF: 655.9, XPF: 119.3, YER: 266.5,
  ZAR: 19.52, ZMW: 28.45, ZWL: 26.50,
};

export function getFallbackRates(): ExchangeRates {
  return {
    base: 'EUR',
    date: '2026-11-28',
    rates: FALLBACK_RATES,
    source: 'fallback',
    fetchedAt: Date.now(),
  };
}
```

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/features/currency/lib/conversion.ts src/features/currency/lib/rates-fallback.ts
git commit -m "feat(currency): add conversion logic and static fallback rates"
```

---

### Task 3: Navigation Config

**Files:**
- Create: `src/config/navigation.ts`

**Interfaces:**
- Produces: `navigation` array consumed by Navbar

- [ ] **Step 1: Create `src/config/navigation.ts`**

```ts
export interface NavItem {
  href: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
  comingSoon?: boolean;
}

export const navigation: readonly NavItem[] = [
  { href: '/', label: 'Currency', active: true },
  { href: '/flights', label: 'Flights', disabled: true, comingSoon: true },
  { href: '/stays', label: 'Stays', disabled: true, comingSoon: true },
] as const;

export function getActiveItem(pathname: string): NavItem | undefined {
  return navigation.find(item => item.href === pathname);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/config/navigation.ts
git commit -m "feat(config): add navigation config with Currency, Flights (soon), Stays (soon)"
```

---

### Task 4: Fonts & Theme Setup

**Files:**
- Modify: `src/app/layout.tsx` (create)
- Modify: `next.config.ts` (add font config)
- Create: `src/styles/theme.css` (optional, can be in globals.css)

**Interfaces:**
- Consumes: CSS variables from globals.css
- Produces: Font loading, root layout structure

- [ ] **Step 1: Update `next.config.ts` with font optimization**

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'flagcdn.com' },
      { protocol: 'https', hostname: 'flagsapi.com' },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 2: Create `src/app/layout.tsx` with fonts and metadata**

```tsx
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Travelo — Fast Currency Converter & Travel Companion',
  description: 'Instant, precise currency conversion with live rates. Works offline. Built for travelers.',
  keywords: ['currency converter', 'exchange rates', 'travel', 'finance', 'forex'],
  authors: [{ name: 'Travelo' }],
  creator: 'Travelo',
  publisher: 'Travelo',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://travelo.app',
    siteName: 'Travelo',
    title: 'Travelo — Fast Currency Converter & Travel Companion',
    description: 'Instant, precise currency conversion with live rates. Works offline. Built for travelers.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Travelo Currency Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travelo — Fast Currency Converter',
    description: 'Instant, precise currency conversion with live rates. Works offline.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#FAFAFA',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontClass = `${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="en" class={fontClass}>
      <head>
        <link rel="preconnect" href="https://api.frankfurter.dev" />
        <link rel="dns-prefetch" href="https://api.frankfurter.dev" />
      </head>
      <body className="bg-bg text-ink antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx next.config.ts
git commit -m "feat(ui): add fonts (Plus Jakarta Sans, Inter, JetBrains Mono) and SEO metadata"
```

---

### Task 5: Navbar Component

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/index.ts`

**Interfaces:**
- Consumes: `navigation` from `src/config/navigation.ts`
- Produces: `Navbar` component

- [ ] **Step 1: Create `src/components/layout/Navbar.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { navigation, type NavItem } from '@/config/navigation';
import { Airplane, Home, Hotel } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Currency: Home,
  Flights: Airplane,
  Stays: Hotel,
};

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-sm" role="navigation" aria-label="Main navigation">
      <div className="mx-auto max-w-3xl px-4">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2" aria-label="Travelo Home">
            <span className="text-xl font-heading font-bold text-ink">Travelo</span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-medium text-accent bg-accent/10 rounded-full uppercase tracking-wider">
              Beta
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex flex-1 items-center justify-center gap-1">
            {navigation.map((item: NavItem) => {
              const Icon = ICON_MAP[item.label] || Home;
              const isActive = pathname === item.href;
              const isDisabled = item.disabled;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  disabled={isDisabled}
                  aria-current={isActive ? 'page' : undefined}
                  aria-disabled={isDisabled}
                  className={cn(
                    'relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors rounded-lg',
                    isDisabled
                      ? 'text-ink-muted/50 cursor-not-allowed'
                      : isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-ink-muted hover:text-ink hover:bg-border/50',
                    item.comingSoon && 'pr-8'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.comingSoon && (
                    <span className="absolute -right-1 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted/60 bg-border rounded-full uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Spacer for symmetry */}
          <div className="w-10" />
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Create `src/components/layout/index.ts`**

```ts
export { Navbar } from './Navbar';
```

- [ ] **Step 3: Update `src/app/layout.tsx` to include Navbar**

```tsx
// In RootLayout, add Navbar import and render it inside body
import { Navbar } from '@/components/layout';

// Inside body, before {children}:
<Navbar />
<main className="flex-1">{children}</main>
```

- [ ] **Step 4: Run type-check and dev build test**

Run: `npm run type-check && npm run build`
Expected: PASS, build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Navbar.tsx src/components/layout/index.ts src/app/layout.tsx
git commit -m "feat(layout): add responsive Navbar with config-driven nav items and coming-soon pills"
```

---

### Task 6: Server-Side Rate Fetching & Home Page

**Files:**
- Create: `src/lib/fetch-rates.ts`
- Modify: `src/app/page.tsx` (create)

**Interfaces:**
- Consumes: `getFallbackRates()` from Task 2, `ExchangeRates` type
- Produces: `fetchRates()` server function, Home page rendering Converter with initial rates

- [ ] **Step 1: Create `src/lib/fetch-rates.ts`**

```ts
import type { ExchangeRates } from '@/features/currency/types';
import { getFallbackRates } from '@/features/currency/lib/rates-fallback';

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates';
const REVALIDATE_SECONDS = 3600; // 1 hour

export async function fetchRates(base = 'EUR'): Promise<ExchangeRates> {
  try {
    const response = await fetch(`${FRANKFURTER_URL}?base=${base}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Travelo/1.0 (+https://travelo.app)',
      },
    });

    if (!response.ok) {
      throw new Error(`Frankfurter API error: ${response.status}`);
    }

    const data = await response.json();

    // Frankfurter returns: { base, date, rates: { ... } }
    if (!data.rates || typeof data.rates !== 'object') {
      throw new Error('Invalid response format from Frankfurter');
    }

    return {
      base: data.base,
      date: data.date,
      rates: data.rates,
      source: 'api',
      fetchedAt: Date.now(),
    };
  } catch (error) {
    console.warn('[Travelo] Rate fetch failed, using fallback:', error);
    return getFallbackRates();
  }
}
```

- [ ] **Step 2: Create `src/app/page.tsx`**

```tsx
import { fetchRates } from '@/lib/fetch-rates';
import { CurrencyConverter } from '@/features/currency/components/CurrencyConverter';

export const revalidate = 3600; // 1 hour ISR

export default async function HomePage() {
  const rates = await fetchRates('EUR');

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <CurrencyConverter initialRates={rates} />
      </main>
    </div>
  );
}
```

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/lib/fetch-rates.ts src/app/page.tsx
git commit -m "feat(currency): add server-side rate fetching with Frankfurter.dev and fallback"
```

---

### Task 7: Currency Selector Dropdown

**Files:**
- Create: `src/components/ui/Dropdown.tsx`
- Create: `src/features/currency/components/CurrencySelector.tsx`

**Interfaces:**
- Consumes: `CURRENCIES`, `getCurrency` from Task 1
- Produces: Reusable `Dropdown` primitive, `CurrencySelector` component

- [ ] **Step 1: Create `src/components/ui/Dropdown.tsx`**

```tsx
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Search, X } from 'lucide-react';

interface DropdownOption<T> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface DropdownProps<T> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  searchable?: boolean;
  searchKey?: (option: DropdownOption<T>) => string;
  className?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export function Dropdown<T>({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = false,
  searchKey = (o) => o.label,
  className,
  disabled,
  'aria-label': ariaLabel,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredOptions = searchable && searchQuery
    ? options.filter(opt => searchKey(opt).toLowerCase().includes(searchQuery.toLowerCase()))
    : options;

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable && inputRef.current) {
      inputRef.current.focus();
    }
    setHighlightedIndex(-1);
  }, [isOpen, searchable]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setHighlightedIndex(prev => Math.min(prev + 1, filteredOptions.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setHighlightedIndex(prev => Math.max(prev - 1, -1));
        break;
      case 'Enter':
        event.preventDefault();
        if (highlightedIndex >= 0) {
          onChange(filteredOptions[highlightedIndex].value);
          setIsOpen(false);
          setSearchQuery('');
          setHighlightedIndex(-1);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
        break;
    }
  }, [filteredOptions, highlightedIndex, onChange]);

  const handleOptionClick = (optionValue: T) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchQuery('');
    setHighlightedIndex(-1);
  };

  return (
    <div ref={dropdownRef} className={cn('relative w-full', className)}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={cn(
          'flex w-full items-center justify-between gap-3 px-4 py-3 text-left bg-card border border-border rounded-lg transition-colors',
          'hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          disabled && 'opacity-50 cursor-not-allowed',
          isOpen && 'border-accent bg-accent/5'
        )}
      >
        <div className="flex-1 flex items-center gap-3 min-w-0">
          {selectedOption?.icon && <span className="flex-shrink-0">{selectedOption.icon}</span>}
          <span className="truncate font-medium text-ink">{selectedOption?.label ?? placeholder}</span>
        </div>
        <ChevronDown className={cn('h-5 w-5 text-ink-muted transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-full max-h-96 overflow-auto rounded-lg border border-border bg-card shadow-lg animate-in fade-in-0 zoom-in-95 duration-150">
          {searchable && (
            <div className="relative p-2 border-b border-border">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search currencies..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-bg border border-border rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Search currencies"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
          <div role="listbox" aria-label={ariaLabel}>
            {filteredOptions.map((option, index) => (
              <button
                key={String(option.value)}
                type="button"
                role="option"
                aria-selected={option.value === value}
                aria-disabled={disabled}
                onClick={() => !disabled && handleOptionClick(option.value)}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                  'hover:bg-accent/10 focus-visible:outline-none focus-visible:bg-accent/10',
                  option.value === value && 'bg-accent/10 text-accent',
                  highlightedIndex === index && 'bg-accent/5',
                  disabled && 'opacity-50'
                )}
              >
                {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                <div className="flex-1 min-w-0">
                  <span className="block truncate font-medium">{option.label}</span>
                  {option.description && (
                    <span className="block truncate text-xs text-ink-muted">{option.description}</span>
                  )}
                </div>
                {option.value === value && (
                  <svg className="h-4 w-4 text-accent flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-4 py-3 text-center text-sm text-ink-muted">No currencies found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create `src/features/currency/components/CurrencySelector.tsx`**

```tsx
'use client';

import { Dropdown } from '@/components/ui/Dropdown';
import { CURRENCIES, getCurrency } from '@/features/currency/lib/currency-meta';
import type { Currency } from '@/features/currency/types';

interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
  label?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export function CurrencySelector({
  value,
  onChange,
  label,
  disabled,
  'aria-label': ariaLabel,
}: CurrencySelectorProps) {
  const currency = getCurrency(value);
  const options = CURRENCIES.map((c: Currency) => ({
    value: c.code,
    label: `${c.flag} ${c.code}`,
    description: `${c.name} (${c.symbol})`,
    icon: <span className="text-base">{c.flag}</span>,
  }));

  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-ink-muted">{label}</label>
      )}
      <Dropdown
        options={options}
        value={value}
        onChange={onChange}
        searchable
        searchKey={opt => `${opt.label} ${opt.description}`}
        disabled={disabled}
        aria-label={ariaLabel || label || 'Select currency'}
      />
    </div>
  );
}
```

- [ ] **Step 3: Create `src/components/ui/index.ts`**

```ts
export { Dropdown } from './Dropdown';
```

- [ ] **Step 4: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/Dropdown.tsx src/components/ui/index.ts src/features/currency/components/CurrencySelector.tsx
git commit -m "feat(currency): add searchable CurrencySelector dropdown with flags, keyboard nav"
```

---

### Task 8: Button & UI Primitives

**Files:**
- Create: `src/components/ui/Button.tsx`
- Modify: `src/components/ui/index.ts`

**Interfaces:**
- Produces: Reusable `Button` component with variants

- [ ] **Step 1: Create `src/components/ui/Button.tsx`**

```tsx
'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-accent text-white hover:bg-accent-hover active:bg-accent-hover/90',
      secondary: 'bg-border text-ink hover:bg-border/80 active:bg-border',
      ghost: 'text-ink hover:bg-border active:bg-border/80',
      outline: 'border border-border bg-transparent text-ink hover:bg-border active:bg-border/80',
      danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
    };
    
    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-4 py-2 text-sm gap-2',
      lg: 'px-6 py-3 text-base gap-2',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
```

- [ ] **Step 2: Update `src/components/ui/index.ts`**

```ts
export { Dropdown } from './Dropdown';
export { Button } from './Button';
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/Button.tsx src/components/ui/index.ts
git commit -m "feat(ui): add Button primitive with variants and sizes"
```

---

### Task 9: Core Conversion Hook & localStorage

**Files:**
- Create: `src/features/currency/hooks/useLocalStorage.ts`
- Create: `src/features/currency/hooks/useCurrencyConversion.ts`

**Interfaces:**
- Consumes: `convert()` from Task 2, `ExchangeRates` type
- Produces: `useLocalStorage<T>()`, `useCurrencyConversion(initialRates)` hook

- [ ] **Step 1: Create `src/features/currency/hooks/useLocalStorage.ts`**

```ts
'use client';

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`[Travelo] Failed to save ${key} to localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
```

- [ ] **Step 2: Create `src/features/currency/hooks/useCurrencyConversion.ts`**

```ts
'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { convert, type ConversionResult, type ExchangeRates } from '../lib/conversion';
import { useLocalStorage } from './useLocalStorage';

const RATES_STORAGE_KEY = 'travelo:rates';
const PAIR_STORAGE_KEY = 'travelo:pair';
const RATES_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CachedRates {
  rates: ExchangeRates;
  timestamp: number;
}

interface CurrencyPair {
  from: string;
  to: string;
}

export function useCurrencyConversion(initialRates: ExchangeRates) {
  // Load cached rates or use initial
  const [cachedRates, setCachedRates] = useLocalStorage<CachedRates | null>(RATES_STORAGE_KEY, null);
  const [pair, setPair] = useLocalStorage<CurrencyPair>(PAIR_STORAGE_KEY, { from: 'EUR', to: 'USD' });
  const [fromAmount, setFromAmount] = useState(1);
  const [isOnline, setIsOnline] = useState(true);
  const [lastFetchSource, setLastFetchSource] = useState<'api' | 'fallback' | 'cache'>(initialRates.source);

  // Determine effective rates: cached (if fresh) > initial
  const effectiveRates = useMemo((): ExchangeRates => {
    if (cachedRates && Date.now() - cachedRates.timestamp < RATES_TTL_MS) {
      return { ...cachedRates.rates, source: 'cache' };
    }
    return initialRates;
  }, [cachedRates, initialRates]);

  // Conversion result
  const conversion = useMemo((): ConversionResult => {
    return convert(fromAmount, pair.from, pair.to, effectiveRates);
  }, [fromAmount, pair.from, pair.to, effectiveRates]);

  // Online/offline detection
  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  // Persist rates when they come from API
  useEffect(() => {
    if (initialRates.source === 'api') {
      setCachedRates({ rates: initialRates, timestamp: Date.now() });
      setLastFetchSource('api');
    }
  }, [initialRates, setCachedRates]);

  const handleFromAmountChange = useCallback((amount: number) => {
    setFromAmount(Math.max(0, amount));
  }, []);

  const handleFromCurrencyChange = useCallback((code: string) => {
    setPair(prev => ({ ...prev, from: code }));
  }, [setPair]);

  const handleToCurrencyChange = useCallback((code: string) => {
    setPair(prev => ({ ...prev, to: code }));
  }, [setPair]);

  const handleSwap = useCallback(() => {
    setPair(prev => ({ from: prev.to, to: prev.from }));
  }, [setPair]);

  return {
    // State
    fromAmount,
    setFromAmount: handleFromAmountChange,
    fromCurrency: pair.from,
    setFromCurrency: handleFromCurrencyChange,
    toCurrency: pair.to,
    setToCurrency: handleToCurrencyChange,
    conversion,
    isOnline,
    ratesSource: effectiveRates.source,
    // Actions
    swap: handleSwap,
  };
}
```

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/features/currency/hooks/useLocalStorage.ts src/features/currency/hooks/useCurrencyConversion.ts
git commit -m "feat(currency): add useCurrencyConversion hook with localStorage persistence and offline detection"
```

---

### Task 10: CurrencyConverter Main Component

**Files:**
- Create: `src/features/currency/components/CurrencyConverter.tsx`

**Interfaces:**
- Consumes: `useCurrencyConversion` from Task 9, `CurrencySelector` from Task 7, `Button` from Task 8, `QuickAmountGrid` (Task 11), `Pinboard` (Task 12), `OfflineBadge` (Task 13)
- Produces: Main client component orchestrating all converter UI

- [ ] **Step 1: Create `src/features/currency/components/CurrencyConverter.tsx`**

```tsx
'use client';

import { useCurrencyConversion } from '../hooks/useCurrencyConversion';
import { CurrencySelector } from './CurrencySelector';
import { QuickAmountGrid } from './QuickAmountGrid';
import { Pinboard } from './Pinboard';
import { OfflineBadge } from './OfflineBadge';
import { Button } from '@/components/ui/Button';
import { cn, formatNumber } from '@/lib/utils';
import { SwapHorizontal, TrendingUp } from 'lucide-react';
import type { ExchangeRates } from '../types';

interface CurrencyConverterProps {
  initialRates: ExchangeRates;
}

export function CurrencyConverter({ initialRates }: CurrencyConverterProps) {
  const {
    fromAmount,
    setFromAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    conversion,
    isOnline,
    ratesSource,
    swap,
  } = useCurrencyConversion(initialRates);

  const { toAmount, rate, invertedRate, source } = conversion;
  const fromCurrencyMeta = getCurrency(fromCurrency);
  const toCurrencyMeta = getCurrency(toCurrency);

  const isCached = source === 'cache' || ratesSource === 'cache';
  const isFallback = source === 'fallback' || ratesSource === 'fallback';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-ink tracking-tight">
          Currency Converter
        </h1>
        <p className="text-ink-muted">
          Live mid-market rates • Updates hourly • Works offline
        </p>
        <div className="flex items-center justify-center gap-2">
          <OfflineBadge isOnline={isOnline} isCached={isCached} />
          <div className={cn('flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full', isCached ? 'bg-amber-100 text-amber-800' : isFallback ? 'bg-orange-100 text-orange-800' : 'bg-emerald-100 text-emerald-800')}>
            {isCached && <TrendingUp className="h-3 w-3" aria-hidden="true" />}
            {isCached ? 'Cached rate' : isFallback ? 'Fallback rate' : 'Live rate'}
          </div>
        </div>
      </div>

      {/* Main Converter Card */}
      <div className="bg-card border border-border rounded-xl shadow p-6 space-y-6">
        {/* Amount Input */}
        <div className="space-y-4">
          <label htmlFor="from-amount" className="sr-only">Amount to convert</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted font-mono tabular-nums">
              {fromCurrencyMeta?.symbol}
            </span>
            <input
              id="from-amount"
              type="number"
              value={fromAmount}
              onChange={e => setFromAmount(e.value === '' ? 0 : Number(e.value))}
              onBlur={e => { if (e.value === '') setFromAmount(0); }}
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              className={cn(
                'w-full bg-bg border border-border rounded-lg px-4 py-4 text-3xl sm:text-4xl font-mono tabular-nums text-ink',
                'placeholder:text-ink-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                'pl-10 pr-4'
              )}
              aria-label={`Amount in ${fromCurrencyMeta?.name}`}
              autoComplete="off"
            />
          </div>
        </div>

        {/* From Currency Selector */}
        <div className="space-y-2">
          <label htmlId="from-currency" className="text-sm font-medium text-ink-muted">From</label>
          <CurrencySelector
            value={fromCurrency}
            onChange={setFromCurrency}
            aria-label="Source currency"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={swap}
            aria-label="Swap currencies"
            className="relative p-2 rounded-full hover:bg-border active:bg-border/80 transition-all duration-300"
          >
            <SwapHorizontal className="h-5 w-5 text-ink-muted transition-transform duration-300" />
            <span className="sr-only">Swap currencies</span>
          </Button>
        </div>

        {/* To Currency Selector */}
        <div className="space-y-2">
          <label htmlId="to-currency" className="text-sm font-medium text-ink-muted">To</label>
          <CurrencySelector
            value={toCurrency}
            onChange={setToCurrency}
            aria-label="Target currency"
          />
        </div>

        {/* Result Display */}
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-baseline justify-between gap-4">
            <div className="flex-1 min-w-0">
              <span className="text-sm text-ink-muted">{toCurrencyMeta?.name}</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-mono tabular-nums font-semibold text-ink">
                  {formatNumber(toAmount, toCurrencyMeta?.decimals ?? 2)}
                </span>
                <span className="text-ink-muted font-mono tabular-nums">{toCurrencyMeta?.symbol}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-ink-muted">Rate</div>
              <div className="font-mono tabular-nums text-sm font-medium text-ink">
                1 {fromCurrency} = {formatNumber(rate, 6)} {toCurrency}
              </div>
            </div>
          </div>
          <div className="text-xs text-ink-muted flex items-center justify-between">
            <span>1 {toCurrency} = {formatNumber(invertedRate, 6)} {fromCurrency}</span>
            <span className="font-mono tabular-nums">
              {source === 'api' ? 'Live' : source === 'cache' ? 'Cached' : 'Fallback'} • {new Date(initialRates.fetchedAt).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Amount Grid */}
      <QuickAmountGrid
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
        rate={rate}
        invertedRate={invertedRate}
        fromDecimals={fromCurrencyMeta?.decimals ?? 2}
        toDecimals={toCurrencyMeta?.decimals ?? 2}
      />

      {/* Pinboard */}
      <Pinboard
        baseCurrency={fromCurrency}
        targetCurrency={toCurrency}
        rate={rate}
        baseDecimals={fromCurrencyMeta?.decimals ?? 2}
        targetDecimals={toCurrencyMeta?.decimals ?? 2}
      />
    </div>
  );
}

// Import getCurrency here to avoid circular deps
import { getCurrency } from '../lib/currency-meta';
```

- [ ] **Step 2: Run type-check**

Run: `npm run type-check`
Expected: PASS (will have errors for QuickAmountGrid, Pinboard, OfflineBadge - those are next tasks)

- [ ] **Step 3: Commit**

```bash
git add src/features/currency/components/CurrencyConverter.tsx
git commit -m "feat(currency): add CurrencyConverter main component orchestrating all sub-components"
```

---

### Task 11: QuickAmountGrid Component

**Files:**
- Create: `src/features/currency/components/QuickAmountGrid.tsx`

**Interfaces:**
- Consumes: rate, invertedRate, currency decimals
- Produces: Grid showing 1, 5, 10, 25, 50, 100, 500, 1000 conversions both ways

- [ ] **Step 1: Create `src/features/currency/components/QuickAmountGrid.tsx`**

```tsx
'use client';

import { cn, formatNumber } from '@/lib/utils';

const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100, 500, 1000];

interface QuickAmountGridProps {
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  invertedRate: number;
  fromDecimals: number;
  toDecimals: number;
}

export function QuickAmountGrid({
  fromCurrency,
  toCurrency,
  rate,
  invertedRate,
  fromDecimals,
  toDecimals,
}: QuickAmountGridProps) {
  const fromCurrencyMeta = getCurrency(fromCurrency);
  const toCurrencyMeta = getCurrency(toCurrency);

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <h3 className="mb-3 text-sm font-medium text-ink-muted uppercase tracking-wider">
        Quick Reference
      </h3>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {QUICK_AMOUNTS.map(amount => {
          const toAmount = amount * rate;
          const fromAmount = amount * invertedRate;
          
          return (
            <div
              key={amount}
              className={cn(
                'p-3 text-center rounded-lg bg-bg border border-border/50',
                'hover:border-accent/50 transition-colors'
              )}
            >
              <div className="font-mono tabular-nums text-lg font-semibold text-ink">
                {formatNumber(toAmount, toDecimals)}
              </div>
              <div className="text-[10px] text-ink-muted uppercase tracking-wider font-medium">
                {amount} {fromCurrency} → {toCurrency}
              </div>
              <div className="mt-1 pt-1 border-t border-border/50">
                <div className="font-mono tabular-nums text-sm text-ink-muted">
                  {formatNumber(fromAmount, fromDecimals)}
                </div>
                <div className="text-[10px] text-ink-muted uppercase tracking-wider">
                  {amount} {toCurrency} → {fromCurrency}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { getCurrency } from '../lib/currency-meta';
```

- [ ] **Step 2: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/features/currency/components/QuickAmountGrid.tsx
git commit -m "feat(currency): add QuickAmountGrid with 8 denominations bidirectional conversion"
```

---

### Task 12: Pinboard Component

**Files:**
- Create: `src/features/currency/components/Pinboard.tsx`

**Interfaces:**
- Consumes: rate, currency decimals, `useLocalStorage` for pinned currencies
- Produces: Up to 3 pinned target currencies with instant conversion

- [ ] **Step 1: Create `src/features/currency/components/Pinboard.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { cn, formatNumber } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { CurrencySelector } from './CurrencySelector';
import { Plus, X, Pin } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CURRENCIES, getCurrency } from '../lib/currency-meta';
import type { Currency } from '../types';

const PINBOARD_STORAGE_KEY = 'travelo:pinned';
const MAX_PINS = 3;

interface PinboardProps {
  baseCurrency: string;
  targetCurrency: string;
  rate: number;
  baseDecimals: number;
  targetDecimals: number;
}

export function Pinboard({
  baseCurrency,
  targetCurrency,
  rate,
  baseDecimals,
  targetDecimals,
}: PinboardProps) {
  const [pinnedCurrencies, setPinnedCurrencies] = useLocalStorage<string[]>(PINBOARD_STORAGE_KEY, []);
  const [showAddDropdown, setShowAddDropdown] = useState(false);
  const [newPinCurrency, setNewPinCurrency] = useState('');

  // Filter out base and current target from available pins
  const availableCurrencies = CURRENCIES.filter(
    c => c.code !== baseCurrency && c.code !== targetCurrency && !pinnedCurrencies.includes(c.code)
  );

  const handleAddPin = () => {
    if (newPinCurrency && pinnedCurrencies.length < MAX_PINS && !pinnedCurrencies.includes(newPinCurrency)) {
      setPinnedCurrencies([...pinnedCurrencies, newPinCurrency]);
      setNewPinCurrency('');
      setShowAddDropdown(false);
    }
  };

  const handleRemovePin = (code: string) => {
    setPinnedCurrencies(pinnedCurrencies.filter(c => c !== code));
  };

  const pinnedData = pinnedCurrencies.map(code => {
    const currency = getCurrency(code);
    if (!currency) return null;
    const converted = rate * (1 / getRate(baseCurrency, code, { rates: { [baseCurrency]: 1, [code]: rate } }));
    // Simpler: use direct cross rate
    const baseToPinned = getRate(baseCurrency, code, { base: 'EUR', date: '', rates: { [baseCurrency]: 1, [code]: rate }, source: 'api', fetchedAt: 0 });
    return { currency, rate: baseToPinned };
  }).filter(Boolean);

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="flex items-center gap-2 text-sm font-medium text-ink-muted uppercase tracking-wider">
          <Pin className="h-4 w-4" aria-hidden="true" />
          Pinned Currencies
          <span className="text-xs font-normal text-ink-muted/60">({pinnedCurrencies.length}/{MAX_PINS})</span>
        </h3>
        {pinnedCurrencies.length < MAX_PINS && (
          <Button variant="ghost" size="sm" onClick={() => setShowAddDropdown(true)} className="gap-1.5">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add</span>
          </Button>
        )}
      </div>

      {pinnedCurrencies.length === 0 ? (
        <div className="text-center py-8 text-ink-muted">
          <p className="text-sm">Pin up to {MAX_PINS} currencies to track them at a glance</p>
          <p className="text-xs mt-1">Click "Add" to select a currency</p>
        </div>
      ) : (
        <div className="space-y-3" role="list" aria-label="Pinned currency conversions">
          {pinnedData.map(({ currency, rate: pinRate }) => (
            <div
              key={currency.code}
              className={cn(
                'flex items-center justify-between p-3 rounded-lg bg-bg border border-border/50',
                'hover:border-accent/50 transition-colors'
              )}
              role="listitem"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="text-lg">{currency.flag}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink truncate">{currency.code}</span>
                    <span className="text-xs text-ink-muted">{currency.name}</span>
                  </div>
                  <div className="font-mono tabular-nums text-sm text-ink">
                    1 {baseCurrency} = {formatNumber(pinRate, currency.decimals)} {currency.code}
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemovePin(currency.code)}
                aria-label={`Remove ${currency.code} from pinned`}
                className="text-ink-muted hover:text-red-600 hover:bg-red-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {showAddDropdown && (
        <div className="mt-4 animate-in fade-in-0 zoom-in-95 duration-150">
          <CurrencySelector
            value={newPinCurrency || availableCurrencies[0]?.code || ''}
            onChange={setNewPinCurrency}
            disabled={availableCurrencies.length === 0}
            aria-label="Select currency to pin"
          />
          <div className="flex gap-2 mt-3">
            <Button variant="primary" size="sm" onClick={handleAddPin} disabled={!newPinCurrency || pinnedCurrencies.length >= MAX_PINS}>
              Pin
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { setShowAddDropdown(false); setNewPinCurrency(''); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function getRate(from: string, to: string, rates: { rates: Record<string, number> }): number {
  const fromRate = rates.rates[from];
  const toRate = rates.rates[to];
  if (!fromRate || !toRate) return 0;
  return toRate / fromRate;
}
```

- [ ] **Step 2: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/features/currency/components/Pinboard.tsx
git commit -m "feat(currency): add Pinboard with up to 3 pinned currencies, localStorage persistence"
```

---

### Task 13: OfflineBadge Component

**Files:**
- Create: `src/features/currency/components/OfflineBadge.tsx`

**Interfaces:**
- Consumes: `isOnline`, `isCached` booleans
- Produces: Subtle offline/cached indicator badge

- [ ] **Step 1: Create `src/features/currency/components/OfflineBadge.tsx`**

```tsx
'use client';

import { cn } from '@/lib/utils';
import { WifiOff, HardDrive, Cloud } from 'lucide-react';

interface OfflineBadgeProps {
  isOnline: boolean;
  isCached: boolean;
}

export function OfflineBadge({ isOnline, isCached }: OfflineBadgeProps) {
  if (isOnline && !isCached) return null;

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full animate-in fade-in-0 slide-in-from-top-2 duration-200',
        !isOnline
          ? 'bg-red-50 text-red-700 border border-red-200'
          : 'bg-amber-50 text-amber-700 border border-amber-200'
      )}
      role="status"
      aria-live="polite"
    >
      {!isOnline ? (
        <>
          <WifiOff className="h-3 w-3" aria-hidden="true" />
          <span>Offline</span>
        </>
      ) : isCached ? (
        <>
          <HardDrive className="h-3 w-3" aria-hidden="true" />
          <span>Cached rate</span>
        </>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 2: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/features/currency/components/OfflineBadge.tsx
git commit -m "feat(currency): add OfflineBadge with online/offline and cached states"
```

---

### Task 14: Export Barrel Files

**Files:**
- Create: `src/features/currency/components/index.ts`
- Create: `src/features/currency/hooks/index.ts`
- Create: `src/features/currency/lib/index.ts`
- Create: `src/features/currency/index.ts`

**Interfaces:**
- Produces: Clean imports for consumers

- [ ] **Step 1: Create barrel exports**

```ts
// src/features/currency/components/index.ts
export { CurrencyConverter } from './CurrencyConverter';
export { CurrencySelector } from './CurrencySelector';
export { QuickAmountGrid } from './QuickAmountGrid';
export { Pinboard } from './Pinboard';
export { OfflineBadge } from './OfflineBadge';

// src/features/currency/hooks/index.ts
export { useCurrencyConversion } from './useCurrencyConversion';
export { useLocalStorage } from './useLocalStorage';

// src/features/currency/lib/index.ts
export { convert, invertRate, getRate, formatAmount } from './conversion';
export { getFallbackRates } from './rates-fallback';
export { CURRENCIES, CURRENCY_MAP, getCurrency, getCurrencyCodes, MAJOR_CURRENCIES } from './currency-meta';

// src/features/currency/index.ts
export * from './types';
export * from './components';
export * from './hooks';
export * from './lib';
```

- [ ] **Step 2: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/features/currency/components/index.ts src/features/currency/hooks/index.ts src/features/currency/lib/index.ts src/features/currency/index.ts
git commit -m "feat(currency): add barrel exports for clean imports"
```

---

### Task 15: SEO — Sitemap & Robots

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`

**Interfaces:**
- Produces: Dynamic sitemap.xml and robots.txt

- [ ] **Step 1: Create `src/app/sitemap.ts`**

```ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://travelo.app';
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/flights`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/stays`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];
}
```

- [ ] **Step 2: Create `src/app/robots.ts`**

```ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://travelo.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/static/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: PASS, sitemap.xml and robots.txt generated in .next/server/app/

- [ ] **Step 4: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts
git commit -m "feat(seo): add dynamic sitemap.ts and robots.ts"
```

---

### Task 16: Vercel Configuration

**Files:**
- Create: `vercel.ts`

**Interfaces:**
- Produces: Type-safe Vercel config for deployment

- [ ] **Step 1: Create `vercel.ts`**

```ts
import { routes, deploymentEnv, type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  buildCommand: 'npm run build',
  devCommand: 'npm run dev',
  framework: 'nextjs',
  installCommand: 'npm ci',
  regions: ['iad1'],
  functions: {
    'src/app/**/*.ts': {
      maxDuration: 30,
    },
  },
  headers: [
    routes.cacheControl('/_next/static/**', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/fonts/**', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/favicon.ico', { public: true, maxAge: '1 year', immutable: true }),
  ],
  rewrites: [
    // Future-proof: reserve /flights and /stays routes
    routes.rewrite('/flights', '/404'),
    routes.rewrite('/stays', '/404'),
  ],
  env: {
    // No secrets needed - keyless API
  },
};
```

- [ ] **Step 2: Install @vercel/config**

Run: `npm install -D @vercel/config`
Expected: Installs successfully

- [ ] **Step 3: Run type-check**

Run: `npm run type-check`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add vercel.ts package.json package-lock.json
git commit -m "feat(deploy): add vercel.ts config with caching headers and future route rewrites"
```

---

### Task 17: README & Documentation

**Files:**
- Create: `README.md`

**Interfaces:**
- Produces: Complete setup, deploy, and development documentation

- [ ] **Step 1: Create `README.md`**

```markdown
# Travelo — Fast Currency Converter & Travel Companion

[![Vercel Deploy](https://vercelbadge.vercel.app/api/yourusername/travelo)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Ftravelo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Instant, precise currency conversion with live mid-market rates. Works offline. Built for travelers.

## ✨ Features

- **Instant Conversion** — Client-side calculation, zero network delay when typing
- **150+ Currencies** — Searchable dropdowns with flags, ISO codes, full names
- **Live Rates** — Hourly updates from Frankfurter.dev (ECB-sourced, keyless)
- **Offline Support** — Cached rates persist in localStorage, subtle offline badge
- **Quick Reference Grid** — 8 common amounts (1–1000) bidirectional at a glance
- **Pinboard** — Track up to 3 extra currencies simultaneously
- **Swap Animation** — Smooth CSS rotation transition
- **Tabular Numbers** — Digits never shift while typing (JetBrains Mono)
- **Mobile-First** — Native app feel at 375px, centered max-w-3xl on desktop

## 🚀 Quick Start

### Prerequisites

- Node.js 22+ (26 LTS recommended)
- npm 10+
- Git
- GitHub CLI (`gh`) for repo creation
- Vercel CLI (`vercel`) or Vercel dashboard

### Local Development

```bash
# Clone and install
git clone https://github.com/yourusername/travelo.git
cd travelo
npm install

# Start dev server
npm run dev
# Open http://localhost:3000
```

### Initialize Git & Push to GitHub

```bash
# In the travelo directory
git init
git branch -M main
git add .
git commit -m "feat: initial Travelo commit"

# Create GitHub repo and push (requires gh auth)
gh repo create travelo --public --source=. --remote=origin --push
```

### Deploy to Vercel

**Option A: Vercel CLI (recommended)**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login and deploy
vercel login
vercel --prod
```

**Option B: Vercel Dashboard**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import `yourusername/travelo`
3. Framework preset: **Next.js** (auto-detected)
4. Click **Deploy**

### Environment Variables

Travelo uses Frankfurter.dev (keyless) — **no API keys required**.

```bash
# .env.example (empty by design)
# Travelo uses Frankfurter.dev (keyless) - no API keys required
```

## 🏗️ Project Structure

```
travelo/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout, fonts, SEO, Navbar
│   │   ├── page.tsx            # Server Component: fetches rates, renders Converter
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── robots.ts           # Robots.txt
│   │   └── globals.css         # Tailwind v4 + CSS variables
│   ├── components/
│   │   ├── layout/Navbar.tsx   # Config-driven navigation
│   │   └── ui/                 # Button, Dropdown primitives
│   ├── config/navigation.ts    # Single source of truth for nav
│   ├── features/currency/      # Isolated currency feature
│   │   ├── components/         # Converter, Selector, Grid, Pinboard, Badge
│   │   ├── hooks/              # useCurrencyConversion, useLocalStorage
│   │   ├── lib/                # conversion, currency-meta, rates-fallback
│   │   └── types.ts            # TypeScript interfaces
│   └── lib/                    # fetch-rates, utils
├── vercel.ts                   # Vercel TypeScript config
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Plus Jakarta Sans, Inter, JetBrains Mono (next/font/google) |
| API | Frankfurter.dev (ECB rates, keyless) |
| Deployment | Vercel (vercel.ts config) |
| Package Manager | npm |

## 🎨 Design System

- **Background:** Alabaster `#FAFAFA`
- **Cards:** White `#FFFFFF` with Zinc-200 borders
- **Text:** Slate-900 `#0F172A`
- **Accent:** Emerald-600 `#059669`
- **Typography:** Plus Jakarta Sans (headings), Inter (UI), JetBrains Mono (numbers)
- **Numbers:** `tabular-nums` on all rates and amounts

## 📱 Responsive Breakpoints

- Mobile: `< 640px` (native app feel)
- Tablet: `640px - 1024px`
- Desktop: `> 1024px` (centered `max-w-3xl`)

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## 🌐 API & Data

- **Primary:** `https://api.frankfurter.dev/v2/rates` (ECB, hourly, keyless)
- **Fallback:** Static rates dictionary (2026-11-28) in `src/features/currency/lib/rates-fallback.ts`
- **Caching:** Server `revalidate: 3600` (1 hour ISR), Client localStorage (24h TTL)

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build verification
npm run build
```

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with ❤️ for travelers everywhere.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add comprehensive README with setup, deploy, and project docs"
```

---

### Task 18: Git Init, GitHub Push & Vercel Import

**Files:**
- All tracked files

**Interfaces:**
- Consumes: Complete project
- Produces: GitHub repo, Vercel deployment

- [ ] **Step 1: Initialize git if not already**

Run: `git init && git branch -M main`
Expected: Git repo initialized

- [ ] **Step 2: Stage and commit all**

Run: `git add . && git commit -m "feat: complete Travelo v0.1.0 — Currency Converter"`
Expected: Single commit with all files

- [ ] **Step 3: Create GitHub repo via gh CLI**

Run: `gh repo create travelo --public --source=. --remote=origin --push`
Expected: Repo created, code pushed to origin/main

- [ ] **Step 4: Deploy to Vercel**

Run: `vercel --prod`
Expected: Production deployment URL returned

- [ ] **Step 5: Verify deployment**

Open the Vercel URL, verify:
- [ ] Page loads with live rates
- [ ] Conversion works instantly
- [ ] Currency selectors searchable with flags
- [ ] Swap button animates
- [ ] Quick grid shows 8 amounts both ways
- [ ] Pinboard allows adding up to 3 currencies
- [ ] Offline badge appears when DevTools > Network > Offline
- [ ] No console errors

- [ ] **Step 6: Final commit tag**

Run: `git tag v0.1.0 && git push origin --tags`
Expected: Tag pushed

---

## Execution Order Summary

| Task | Dependencies | Est. Time |
|------|--------------|-----------|
| 0: Scaffold & Config | — | 10 min |
| 1: Currency Metadata | 0 | 5 min |
| 2: Conversion & Fallback | 1 | 5 min |
| 3: Navigation Config | 0 | 2 min |
| 4: Fonts & Theme | 0 | 5 min |
| 5: Navbar | 3, 4 | 5 min |
| 6: Rate Fetch + Page | 2, 4 | 5 min |
| 7: Dropdown + Selector | 1, 8 | 10 min |
| 8: Button Primitive | 0 | 5 min |
| 9: Conversion Hook | 2 | 10 min |
| 10: CurrencyConverter | 9, 7, 8 | 10 min |
| 11: QuickAmountGrid | 10 | 5 min |
| 12: Pinboard | 9, 7 | 10 min |
| 13: OfflineBadge | 9 | 3 min |
| 14: Barrel Exports | 7-13 | 3 min |
| 15: Sitemap + Robots | 4 | 3 min |
| 16: Vercel Config | 0 | 3 min |
| 17: README | All | 5 min |
| 18: Git + Deploy | All | 5 min |

**Total: ~115 minutes of implementation time**

---

## Review Gates

After each task:
1. `npm run type-check` — Must pass
2. `npm run lint` — Must pass (after Task 10+)
3. `npm run build` — Must pass (after Task 10+)
4. Commit with conventional message

**Final verification (Task 18):**
- Production URL loads without errors
- All interactive features work
- Lighthouse: Performance > 90, Accessibility > 95
- `next build` output shows successful static generation