# Travelo — Currency Converter for Travelers

[![Vercel Deploy](https://vercelbadge.vercel.app/api/Samprithalder/travelo)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSamprithalder%2Ftravelo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Instant, precise currency conversion with live mid-market rates. Works offline. Built for travelers.

![Travelo Preview](https://travel-app-sand-psi.vercel.app/og-image.png)

## ✨ Features

- **Instant Conversion** — Client-side calculation, zero network delay when typing
- **165+ Currencies** — Searchable dropdowns with flags, ISO codes, full names
- **Live Rates** — Hourly updates from Frankfurter.dev (ECB-sourced, keyless)
- **Offline Support** — Cached rates persist in localStorage (24h TTL), subtle offline badge
- **Quick Reference Grid** — 8 common amounts (1–1000) bidirectional at a glance
- **Pinboard** — Track up to 3 extra currencies simultaneously
- **Split-Flap Animations** — Airport departure board style flip animations on amounts
- **Tabular Numbers** — Digits never shift while typing (JetBrains Mono)
- **Mobile-First** — Native app feel at 375px, responsive up to desktop (max-w-6xl)

## 🎨 Design

**Airport Departure Board Aesthetic** — Dark terminal theme with amber accent, split-flap display animations, monospace typography. Inspired by airport terminal boards and boarding passes.

- **Background:** Deep charcoal `#0B0D12`
- **Cards:** Dark slate `#161A23` with quiet borders
- **Text:** Near white `#E8EBF0` with muted `#7A8290` secondary
- **Accent:** Amber `#E8A838` — departure board yellow
- **Typography:** Space Grotesk (headings), JetBrains Mono (everything else)
- **Numbers:** `tabular-nums` on all rates and amounts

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
git clone https://github.com/Samprithalder/travelo.git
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
2. Import `Samprithalder/travelo`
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
│   │   ├── page.tsx            # Server Component: fetches rates, renders page
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── robots.ts           # Robots.txt
│   │   └── globals.css         # Tailwind v4 + CSS variables (airport theme)
│   ├── components/
│   │   ├── hero/               # AirportBoardHero, FeatureStrip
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
| Fonts | Space Grotesk, JetBrains Mono (next/font/google) |
| API | Frankfurter.dev (ECB rates, keyless) |
| Deployment | Vercel (vercel.ts config) |
| Package Manager | npm |

## 📱 Responsive Breakpoints

- Mobile: `< 640px` (native app feel)
- Tablet: `640px - 1024px`
- Desktop: `> 1024px` (fluid up to max-w-6xl)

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