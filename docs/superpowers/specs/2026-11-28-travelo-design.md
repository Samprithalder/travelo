# Travelo — Design Specification

**Date:** 2026-11-28  
**Status:** Pending Approval  
**Scope:** Phase 1 — Currency Converter Only

---

## Intent & Why

Build **Travelo**, a production-ready, ultra-fast currency conversion web app that feels like a native fintech app. Phase 1 launches exclusively with a high-precision Currency Converter. The architecture is modular and future-proof so sections like `/flights` and `/stays` can be added later as standalone routes without touching the currency engine.

**Success criteria:**
- Sub-100ms interactive conversion (client-side, zero network delay)
- Works offline with cached rates + subtle "Cached offline rate" badge
- Deploys to Vercel with zero config friction
- Clean `next build` — zero TypeScript/ESLint errors
- Mobile-first, native-app feel at 375px; centered `max-w-3xl` on desktop

**Anti-goals:**
- No flight/hotel/destination features in Phase 1
- No user accounts, auth, or databases
- No external API keys required (Frankfurter.dev is keyless)

---

## Constraints

| Constraint | Detail |
|------------|--------|
| Runtime | Next.js 15 App Router, Node.js 26 LTS (Vercel default) |
| Language | TypeScript (strict), ESM |
| Styling | Tailwind CSS v4, CSS variables for theme |
| Icons | Lucide React |
| Fonts | Plus Jakarta Sans (headings), Inter (UI), JetBrains Mono (numbers) via `next/font/google` |
| API | Frankfurter.dev (`https://api.frankfurter.dev/v2/rates`) primary; static fallback dictionary |
| Caching | Server: `revalidate: 3600`; Client: `localStorage` for rates + last pair |
| Deployment | Vercel zero-config via `vercel.ts` |
| Package Manager | npm (lockfile committed) |

---

## Approaches Considered

### 1. Data Fetching Architecture

| Approach | Trade-offs | Decision |
|----------|------------|----------|
| **Server Component fetch in `page.tsx` + `revalidate: 3600`** (chosen) | + Zero client loading on first paint<br>+ Edge-cached automatically<br>+ SEO-friendly HTML rates | ✅ **Chosen** |
| Client-side `fetch` + SWR/React Query | + Background revalidation<br>– Flash of loading on first visit<br>– Extra bundle weight | ❌ |
| Edge Middleware rewrite to API | + Can transform at edge<br>– Overkill for static rates<br>– Adds complexity | ❌ |

### 2. Currency Selector UX

| Approach | Trade-offs | Decision |
|----------|------------|----------|
| **Searchable dropdown with flags + ISO + name** (chosen) | + Scannable for 150+ currencies<br>+ Flag = instant recognition<br>+ Keyboard accessible | ✅ **Chosen** |
| Simple `<select>` | + Native, lightweight<br>– Hard to scan 150+ options<br>– No flags | ❌ |
| Autocomplete combobox | + Power user friendly<br>– More complex<br>– Overkill for currency codes | ❌ |

### 3. Project Structure

| Approach | Trade-offs | Decision |
|----------|------------|----------|
| **Feature-based: `src/features/currency/`** (chosen) | + Isolated, scalable<br>+ Clear boundaries for future `/flights`<br>+ Colocates types, components, hooks | ✅ **Chosen** |
| Flat `src/components/`, `src/hooks/` | + Simpler initially<br>– Becomes messy as features grow<br>– Harder to extract later | ❌ |

### 4. Configuration Format

| Approach | Trade-offs | Decision |
|----------|------------|----------|
| **`vercel.ts` (TypeScript config)** (chosen) | + Type-safe, dynamic, env access<br>+ Modern Vercel recommendation<br>+ Can compute headers/rewrites | ✅ **Chosen** |
| `vercel.json` | + JSON, familiar<br>– No logic, no types<br>– Legacy format | ❌ |

---

## Architecture — The How

### Directory Structure

```
travelo/
├── .github/workflows/       # CI (optional, for later)
├── public/                  # Static assets (flags served from CDN)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout, fonts, metadata, Navbar
│   │   ├── page.tsx         # Server Component: fetches rates, renders Converter
│   │   ├── sitemap.ts       # Dynamic sitemap
│   │   ├── robots.ts        # Robots.txt
│   │   └── globals.css      # Tailwind v4 + CSS variables
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx   # Config-driven, "Flights · Soon" pill
│   │   └── ui/              # Reusable primitives (Button, Dropdown, etc.)
│   ├── config/
│   │   └── navigation.ts    # Single source of truth for nav items
│   ├── features/
│   │   └── currency/
│   │       ├── components/
│   │       │   ├── CurrencyConverter.tsx      # Client: main interactive card
│   │       │   ├── CurrencySelector.tsx       # Client: searchable dropdown
│   │       │   ├── QuickAmountGrid.tsx        # Client: 1/5/10/25/50/100/500/1000
│   │       │   ├── Pinboard.tsx               # Client: up to 3 pinned targets
│   │       │   └── OfflineBadge.tsx           # Client: subtle cached indicator
│   │       ├── hooks/
│   │       │   ├── useCurrencyConversion.ts   # Client: instant calc + localStorage
│   │       │   └── useLocalStorage.ts         # Generic localStorage hook
│   │       ├── lib/
│   │       │   ├── conversion.ts              # Pure math: convert(amount, from, to, rates)
│   │       │   ├── currency-meta.ts           # 150+ currencies: code, name, flag, decimals
│   │       │   └── rates-fallback.ts          # Static fallback rate dictionary
│   │       └── types.ts                       # Currency, Rates, ConversionResult
│   ├── lib/
│   │   ├── fetch-rates.ts         # Server: fetch from Frankfurter + fallback
│   │   └── utils.ts               # cn(), formatNumber(), etc.
│   └── styles/
│       └── theme.css              # CSS custom properties (optional)
├── vercel.ts                      # Vercel TypeScript config
├── next.config.ts                 # Next.js config (fonts, images)
├── tailwind.config.ts             # Tailwind v4 config (if needed)
├── tsconfig.json
├── package.json
├── .gitignore
├── .env.example                   # Template (empty for keyless)
└── README.md
```

### Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      SERVER (page.tsx)                          │
│  fetchRates() ──► { next: { revalidate: 3600 } }               │
│       │                                                         │
│       ▼                                                         │
│  ┌─────────────┐    fallback    ┌──────────────────┐          │
│  │ Frankfurter │ ─────────────► │ Static Fallback  │          │
│  │  .dev API   │   on error     │  (rates-fallback)│          │
│  └─────────────┘                └──────────────────┘          │
│       │                                                         │
│       ▼                                                         │
│  Props ──► <CurrencyConverter initialRates={rates} />          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT (CurrencyConverter)                 │
│  useCurrencyConversion(initialRates)                            │
│       │                                                         │
│       ├─► localStorage.get('rates') → merge with initial       │
│       ├─► localStorage.get('pair') → restore last from/to      │
│       │                                                         │
│       ├─► Instant calculation on input change (zero network)   │
│       │                                                         │
│       └─► localStorage.set('rates') on successful fetch        │
│           localStorage.set('pair') on currency change          │
└─────────────────────────────────────────────────────────────────┘
```

### Key Types

```ts
// src/features/currency/types.ts
export interface Currency {
  code: string;           // "USD"
  name: string;           // "US Dollar"
  flag: string;           // "🇺🇸" or CDN URL
  symbol: string;         // "$"
  decimals: number;       // 2 (most), 0 (JPY), 3 (BHD)
}

export interface ExchangeRates {
  base: string;           // "EUR"
  date: string;           // "2026-11-28"
  rates: Record<string, number>;  // { USD: 1.05, JPY: 165.2, ... }
  source: 'api' | 'fallback' | 'cache';
  fetchedAt: number;      // Date.now()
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

### Navigation Config (Future-Proof)

```ts
// src/config/navigation.ts
export const navigation = [
  { href: '/', label: 'Currency', active: true },
  { href: '/flights', label: 'Flights', disabled: true, comingSoon: true },
  { href: '/stays', label: 'Stays', disabled: true, comingSoon: true },
] as const;
```

### Components — Responsibility Map

| Component | Type | Responsibility |
|-----------|------|----------------|
| `page.tsx` | Server | Fetch rates, pass to Converter, SEO metadata |
| `CurrencyConverter` | Client | Orchestrates input, selectors, grid, pinboard, swap |
| `CurrencySelector` | Client | Searchable dropdown, flag, code, name, keyboard nav |
| `QuickAmountGrid` | Client | 8 denominations × 2 directions, tabular-nums |
| `Pinboard` | Client | Add/remove up to 3 pinned targets, sync with converter |
| `OfflineBadge` | Client | Shows when `navigator.onLine === false` |
| `Navbar` | Client (minimal) | Config-driven links, active state, coming-soon pills |

### Styling — Design Tokens

```css
/* CSS Variables (globals.css) */
:root {
  --bg: #FAFAFA;                    /* Alabaster */
  --card: #FFFFFF;                  /* Pure white */
  --border: #E4E4E7;                /* zinc-200 */
  --ink: #0F172A;                   /* Slate 900 */
  --ink-muted: #64748B;             /* Slate 500 */
  --accent: #059669;                /* Emerald 600 */
  --accent-hover: #047857;          /* Emerald 700 */
  --focus: #059669;                 /* Emerald 600 */
  --radius: 0.75rem;                /* 12px */
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}
```

**Typography:**
- Headings: `Plus Jakarta Sans`, weight 600-700
- UI: `Inter`, weight 400-500
- Numbers: `JetBrains Mono`, `tabular-nums`, `font-variant-numeric: tabular-nums`

### Vercel Config (`vercel.ts`)

```ts
// vercel.ts
import { routes, deploymentEnv, type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  buildCommand: 'npm run build',
  devCommand: 'npm run dev',
  framework: 'nextjs',
  installCommand: 'npm ci',
  regions: ['iad1'], // Primary region
  functions: {
    'src/app/**/*.ts': {
      maxDuration: 30,
    },
  },
  headers: [
    routes.cacheControl('/_next/static/**', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/fonts/**', { public: true, maxAge: '1 year', immutable: true }),
  ],
};
```

### SEO & Metadata

```ts
// src/app/layout.tsx
export const metadata: Metadata = {
  title: 'Travelo — Fast Currency Converter & Travel Companion',
  description: 'Instant, precise currency conversion with live rates. Works offline. Built for travelers.',
  openGraph: { title: 'Travelo — Fast Currency Converter', description: '...', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};
```

---

## What's Left to the Builder

- Implement all components per the responsibility map
- Write `currency-meta.ts` with 150+ currencies (code, name, flag emoji, symbol, decimals)
- Implement `fetch-rates.ts` with Frankfurter.dev + fallback merge
- Add `localStorage` persistence with 24h TTL for rates
- Ensure `tabular-nums` on every numeric display
- Add keyboard accessibility to dropdowns (ArrowUp/Down, Enter, Escape)
- Write `sitemap.ts` and `robots.ts`
- Verify `next build` passes with zero errors
- Initialize git, commit, push to GitHub via `gh`, import to Vercel

---

## Approval

**Please review and approve this design doc.** Once approved, I'll invoke the planning skill and begin implementation.

> **Note:** The design is detailed enough for a talented builder to execute without further clarification. The "Approaches" section documents the key decisions and why alternatives were rejected.