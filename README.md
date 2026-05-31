# Pro Pricing Component

A clean, responsive pricing page built with React, TanStack Start, Tailwind CSS v4, and shadcn/ui.

Supports **dark and light modes** with a toggle, and features three tiers: Hobby (free), Pro (highlighted), and Enterprise (custom).

| Dark mode | Light mode |
|---|---|
| ![Dark mode preview](./docs/preview-dark.png) | ![Light mode preview](./docs/preview-light.png) |

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI rendering |
| TanStack Start | 1.x | SSR framework + file-based routing |
| TanStack Router | 1.x | Type-safe routing |
| TanStack Query | 5.x | Server state (available for extension) |
| Tailwind CSS | v4 | Utility-first styling |
| shadcn/ui (Button) | — | Accessible, styled button component |
| Lucide React | 0.575 | Icons |
| TypeScript | 5.x | Type safety |

---

## Project Structure

```
src/
├── components/
│   ├── PricingCards.tsx      # Main pricing UI component
│   └── ui/
│       └── button.tsx        # shadcn/ui Button
├── lib/
│   └── utils.ts              # cn() utility (clsx + tailwind-merge)
├── routes/
│   ├── __root.tsx            # Root layout, head tags, error/404 pages
│   └── index.tsx             # Home route — renders PricingCards
├── router.tsx                # TanStack Router setup with QueryClient
├── routeTree.gen.ts          # Auto-generated route tree (do not edit)
├── server.ts                 # SSR server entry
├── start.ts                  # TanStack Start middleware
└── styles.css                # Tailwind v4 theme + design tokens
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ or [Bun](https://bun.sh/)

### Install

```bash
# with npm
npm install

# or with bun
bun install
```

### Dev server

```bash
npm run dev
# → http://localhost:3000
```

### Build for production

```bash
npm run build
npm run preview
```

---

## Customising the Plans

All pricing data lives in a single `tiers` array at the top of `src/components/PricingCards.tsx`:

```ts
const tiers: Tier[] = [
  {
    name: "Hobby",
    price: "$0",
    period: "/mo",
    description: "Everything you need to start exploring.",
    features: ["1 project", "Community support", "Up to 1k requests", "Basic analytics"],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$24",
    period: "/mo",
    description: "For growing teams that need more power.",
    features: ["Unlimited projects", "Priority support", "Up to 1M requests", "Advanced analytics", "Custom domains"],
    cta: "Upgrade to Pro",
    popular: true,   // ← adds "Most Popular" badge and highlight border
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions with dedicated support.",
    features: ["Everything in Pro", "SLA & dedicated CSM", "SSO & SCIM", "Audit logs", "Custom contracts"],
    cta: "Contact sales",
  },
];
```

Edit the values, add/remove tiers, or add a `popular: true` flag to any tier to highlight it.

---

## Theming

Colors are defined as CSS custom properties in `src/styles.css` using **oklch** format. Two palettes are provided:

- `:root` — light mode
- `.dark` — dark mode (toggled by `PricingCards.tsx` adding/removing the `dark` class on `<html>`)

To change the primary accent color, update `--primary` and `--primary-foreground` in both `:root` and `.dark`.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Production SSR build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Auto-format with Prettier |

---

## License

MIT
