# FUD RUN - Next.js Crypto Runner Game

Responsive crypto-themed endless runner game built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and shadcn/ui.

## Overview

Run through Crypto Twitter. Dodge the FUD, stack BTC or ETH and survive the market cycle or chase your Endless record.

## Features

- **Responsive Design**: Optimized for both mobile and desktop
- **Multiple Game Modes**: Cycles, Endless, Hardcore
- **Daily Challenge**: Compete in daily tournaments
- **HUD**: Real-time score, health, sats, and multipliers
- **Modal Dialogs**: Help, results, decision, and tip dialogs
- **Touch Controls**: Swipe to dodge, tap to jump on mobile
- **Keyboard Controls**: Arrow keys, Space on desktop

## Tech Stack

- **Framework**: Next.js 16.5.3 (App Router, Turbopack)
- **UI Library**: React 19.3.1
- **Styling**: Tailwind CSS 4.3.3
- **Components**: shadcn/ui (Nova preset)
- **Language**: TypeScript 5
- **Package Manager**: Yarn 1.22.22

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn 1.22.22

### Installation

```bash
git clone https://github.com/rod773/fudrun_nextjs.git
cd fudrun-nextjs
yarn install
```

### Development Server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Production Build

```bash
yarn build
```

### Production Start

```bash
yarn start
```

### Lint

```bash
yarn lint
```

## Project Structure

```
fudrun-nextjs/
├── app/
│   ├── layout.tsx      # Root layout with viewport metadata
│   ├── page.tsx        # Main game page (responsive)
│   └── globals.css     # Tailwind CSS theme variables
├── components/
│   └── ui/
│       ├── button.tsx          # shadcn/ui Button
│       ├── dialog.tsx          # shadcn/ui Dialog
│       ├── dropdown-menu.tsx   # shadcn/ui Dropdown Menu
│       ├── input.tsx           # shadcn/ui Input
│       ├── label.tsx           # shadcn/ui Label
│       ├── separator.tsx       # shadcn/ui Separator
│       ├── sheet.tsx           # shadcn/ui Sheet
│       └── tooltip.tsx         # shadcn/ui Tooltip
├── lib/
│   └── utils.ts        # cn() utility (clsx + tailwind-merge)
├── public/
│   ├── css/
│   │   └── game.css    # Game-specific styles
│   ├── js/             # Game engine JavaScript
│   ├── fonts/          # Game fonts
│   ├── film/           # Intro video assets
│   └── *.webp, *.svg   # Game assets
├── components.json     # shadcn/ui configuration
├── package.json
├── tailwind.config.ts  # Tailwind configuration
├── next.config.ts      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
├── README.md           # This file
└── prompt.txt          # Original creation prompt
```

## Responsive Design

### Breakpoints
- Mobile: `< 640px`
- Tablet/Small Desktop: `640px - 1023px` (`sm`)
- Desktop: `1024px+` (`lg`)

### Key Responsive Patterns

| Element | Mobile | Desktop |
|---------|--------|---------|
| Controls | Touch (swipe/tap) | Keyboard (arrows/Space) |
| Button width | Full width (`w-full`) | Auto width (`sm:w-auto`) |
| Padding | `px-4` | `sm:px-6 lg:px-8` |
| Risk route buttons | Single column | Two columns (`sm:grid-cols-2`) |
| Dialog padding | `p-4` | `sm:p-6 lg:p-8` |

### Viewport

```typescript
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};
```

## Deployment

### Vercel (Recommended)

The easiest way to deploy is to push to GitHub and connect to [Vercel](https://vercel.com).

```bash
git push origin main
```

## License

MIT
