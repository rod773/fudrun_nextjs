# FUD RUN - Project Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technical Stack](#technical-stack)
3. [Project Structure](#project-structure)
4. [Responsive Design](#responsive-design)
5. [Component Library: shadcn/ui](#component-library-shadcnui)
6. [Installation & Setup](#installation--setup)
7. [Development](#development)
8. [Building for Production](#building-for-production)
9. [Game Features](#game-features)
10. [Game Scenes](#game-scenes)
11. [Mobile Responsiveness](#mobile-responsiveness)
12. [Desktop Responsiveness](#desktop-responsiveness)
13. [Accessibility](#accessibility)
14. [Deployment](#deployment)
15. [Troubleshooting](#troubleshooting)

---

## 1. Project Overview

**FUD RUN** is a crypto-themed endless runner game built with Next.js 16. The player runs through Crypto Twitter, dodging FUD (Fear, Uncertainty, Doubt), stacking BTC or ETH, and surviving the market cycle or chasing an Endless record.

The game was made fully responsive for both mobile and desktop devices using shadcn/ui components and Tailwind CSS.

**Live URL**: https://fudrun.vercel.app/

---

## 2. Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.5.3 | React framework (App Router, Turbopack) |
| React | 19.3.1 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4.3.3 | Styling |
| shadcn/ui | Nova preset | UI component library |
| Radix UI | Various | Accessible primitive components |
| clsx / tailwind-merge | Various | Conditional class merging |
| Lucide React | 1.94.0 | Icons |
| Yarn | 1.22.22 | Package manager |

---

## 3. Project Structure

```
fudrun-nextjs/
├── app/
│   ├── layout.tsx      # Root layout - metadata, viewport, html/body
│   ├── page.tsx        # Main game page - all scenes (menu, play, over, etc.)
│   └── globals.css     # Tailwind CSS import + theme variables
├── components/
│   └── ui/
│       ├── button.tsx          # shadcn/ui Button component
│       ├── dialog.tsx          # shadcn/ui Dialog component
│       ├── dropdown-menu.tsx   # shadcn/ui Dropdown Menu component
│       ├── input.tsx           # shadcn/ui Input component
│       ├── label.tsx           # shadcn/ui Label component
│       ├── separator.tsx       # shadcn/ui Separator component
│       ├── sheet.tsx           # shadcn/ui Sheet component
│       └── tooltip.tsx         # shadcn/ui Tooltip component
├── lib/
│   └── utils.ts        # cn() utility (clsx + tailwind-merge)
├── public/
│   ├── css/
│   │   └── game.css    # Game-specific CSS (game engine styles)
│   ├── js/             # Game engine JavaScript modules
│   │   ├── art.js, cinema.js, drive.js, engine.js, game.js
│   │   ├── idle.js, market.js, path.js, raids.js, road.js
│   │   ├── rush.js, score.js, tour.js, views.js, worlds.js
│   │   └── loader.js   # Script loader
│   ├── fonts/          # Game fonts (anton.woff2, etc.)
│   ├── film/           # Intro video assets (again.mp4, again.jpg)
│   ├── icon.svg, fudrun.svg, play.jpg  # Brand assets
│   └── *.webp          # Game sprite sheets
├── components.json     # shadcn/ui configuration
├── next.config.ts      # Next.js configuration
├── tailwind.config.ts  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Dependencies and scripts
├── README.md           # Project readme
└── prompt.txt          # Original creation prompt
```

---

## 4. Responsive Design

The entire game is responsive, adapting to screen sizes from small mobile phones to large desktop monitors.

### Breakpoints Used

| Breakpoint | Min Width | Target Device |
|------------|-----------|---------------|
| Base | 0px | Mobile phones |
| `sm` | 640px | Small tablets / large phones |
| `lg` | 1024px | Desktops |

### Viewport Configuration

In `app/layout.tsx`:

```typescript
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};
```

This prevents zooming on mobile and ensures the game fills the screen.

### Responsive Padding

```tsx
<div className="px-4 sm:px-6 lg:px-8">
```

- Mobile: 1rem padding
- Tablet+: 1.5rem padding
- Desktop: 2rem padding

---

## 5. Component Library: shadcn/ui

shadcn/ui was initialized with:
- **Preset**: Nova (Lucide icons + Geist font)
- **Base color**: Slate
- **CSS variables**: Enabled
- **TypeScript**: Enabled
- **RSC**: Enabled

### Components Created

| Component | File | Used In |
|-----------|------|---------|
| Button | `components/ui/button.tsx` | Play, mode selection, controls, dialogs |
| Dialog | `components/ui/dialog.tsx` | Gas/tip dialog |
| Tooltip | `components/ui/tooltip.tsx` | Hover tooltips |
| Separator | `components/ui/separator.tsx` | Visual dividers |
| Label | `components/ui/label.tsx` | Form labels |
| Input | `components/ui/input.tsx` | Handle input field |
| DropdownMenu | `components/ui/dropdown-menu.tsx` | Menus |
| Sheet | `components/ui/sheet.tsx` | Slide-over panels |

### Utility

`lib/utils.ts` provides the `cn()` function:

```typescript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 6. Installation & Setup

### Prerequisites

- Node.js 20 or higher
- Yarn 1.22.22

### Steps

```bash
# Clone the repository
git clone https://github.com/rod773/fudrun_nextjs.git
cd fudrun-nextjs

# Install dependencies
yarn install

# Start development server
yarn dev

# Open http://localhost:3000
```

---

## 7. Development

```bash
# Run dev server with Turbopack
yarn dev

# Run TypeScript type check
npx tsc --noEmit

# Run ESLint
yarn lint
```

---

## 8. Building for Production

```bash
# Build for production
yarn build

# Start production server
yarn start
```

The build output goes to `.next/` and is optimized for static deployment.

---

## 9. Game Features

### Game Modes

- **Cycles**: Survive market cycles (default mode)
- **Endless**: Endless runner mode
- **Hardcore**: Single-life, high-difficulty mode

### Game Mechanics

- Dodge obstacles (FUD, REKT, liquidations, etc.)
- Collect sats (BTC) or ETH
- Activate Diamond Hands power-up
- Take profits or HODL at decision points
- Daily challenges with leaderboards

### HUD Elements

- Conviction (health hearts)
- Distance traveled (meters)
- Current market stage
- Sats/ETH collected
- Charge meter for power-ups
- Multiplier display
- Boss warnings

---

## 10. Game Scenes

| Scene | Description | Responsive |
|-------|-------------|------------|
| Menu | Mode selection, token choice, play button | Yes |
| Play | Active gameplay with HUD | Yes |
| Over | Game over screen with stats and options | Yes |
| Help | Game instructions and tips | Yes |
| Decision | Take profits vs HODL choice | Yes |
| Daily | Daily tournament info | Yes |

---

## 11. Mobile Responsiveness

### Touch Controls

On mobile devices (detected via `pointer:coarse` or `max-width: 750px`):

- Swipe left/right to dodge
- Tap to jump
- Hold down to slide

These are shown via `sm:hidden` classes, hiding desktop keyboard hints.

### Mobile Layout Adjustments

- Full-width buttons: `w-full sm:w-auto`
- Compact dialog padding: `p-4 sm:p-6 lg:p-8`
- Stacked risk route buttons: `grid-cols-1 sm:grid-cols-2`
- Hidden fullscreen button on game scenes
- Smaller fonts and tighter spacing via media queries in `public/css/game.css`

### Media Queries (from game.css)

```css
@media (max-width: 750px) { /* mobile adjustments */ }
@media (max-width: 980px) { /* tablet adjustments */ }
@media (max-aspect-ratio: 9/10) { /* portrait orientation */ }
@media (max-height: 580px) { /* short screens */ }
@media (max-width: 350px) { /* very small phones */ }
@media (prefers-reduced-motion: reduce) { /* accessibility */ }
```

---

## 12. Desktop Responsiveness

### Keyboard Controls

On desktop (`hidden sm:flex`):

- Left/Right arrow keys: Dodge
- Space: Jump
- Down arrow: Slide
- E key: Activate power-up

### Desktop Layout Adjustments

- Buttons use auto width (`sm:w-auto`)
- Increased padding (`lg:px-8`)
- Larger gap between elements (`sm:gap-4`, `sm:gap-6`)
- Two-column risk route layout (`sm:grid-cols-2`)
- Fullscreen button visible
- Larger fonts and more spacing

---

## 13. Accessibility

- ARIA labels on all interactive elements
- `aria-pressed` on toggle buttons
- `aria-modal` and `aria-labelledby` on dialogs
- Keyboard navigation support
- Focus visible outlines
- `prefers-reduced-motion` support
- `suppressHydrationWarning` for SSR compatibility
- `data-scene` attribute for screen readers to announce scene changes

---

## 14. Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Vercel auto-detects Next.js and deploys

### Manual Deployment

```bash
yarn build
# Deploy .next/ output to your hosting provider
```

---

## 15. Troubleshooting

### Common Issues

**Game JS cannot find DOM elements**

The game engine (`public/js/game.js`) uses `document.getElementById()` to find elements by ID. All game elements retain their original IDs (e.g., `gasDialog`, `start`, `openGas`, `closeGas`, etc.) to maintain compatibility.

**Build fails on Tailwind CSS**

Ensure `globals.css` imports Tailwind CSS:

```css
@import "tailwindcss";
```

**TypeScript errors with Radix UI**

Ensure `@radix-ui/react-label` and other Radix packages are installed:

```bash
yarn add @radix-ui/react-label @radix-ui/react-dialog @radix-ui/react-tooltip
```

---

## 16. License

MIT
