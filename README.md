# Deadicorn — The Cemetery of Billion-Dollar Ideas

> **“We do not celebrate failure. We document it — carefully, unsentimentally, and in full.”**
>
> _An editorial archive and forensic analytics database of history's most expensive startup collapses. Study the blueprints of the buildings that did not stand._

---

## 🏛️ Project Overview

**Deadicorn** is a premium, high-fidelity web application built to index, catalog, and analyze failed venture capital projects. Built on the ruins of billion-dollar ideas, it serves as an educational cemetery and warnings database for founders, product managers, and investors.

Instead of general advice or simple tables, Deadicorn dissects each failure under a clean lens, detailing:

- **Forensic Autopsies**: In-depth stories of product-market mismatches, Capex addiction, and strategic blindness.
- **Failure DNA**: Quantitative analysis across eight primary failure vectors (PMF, Burn Rate, Competition, Timing, Leadership, Monetization, Demand, and Execution).
- **Interactive Timelines**: Graphical logs tracking the lifecycle from initial funding peaks to absolute liquidation.

---

## ⚡ Key Features

- **Live Capital Burn Counter**: A real-time running ticker simulating ongoing global venture capital destruction, ticking up from the cumulative sum of all indexed deadicorns ($37.5B+).
- **Interactive Case Spotlight Carousel**: A curated tabbed showcase of high-profile collapses (_Quibi_, _MoviePass_, _Theranos_, _WeWork_) displaying key milestones, lifespans, and DNA fingerprints.
- **Bento Statistics Dashboard**: An aggregate analytics grid showing overall trends, median startup lifespans, and graveyard database scales.
- **tactile Tombstone Explorer**: An instant category-filtered catalog of tombstones right on the homepage, complete with slide-out summaries and primary lessons.
- **Failure Lab (Analytics Visualizer)**: Dynamic HTML scatter plots and industry breakdowns mapping the relationship between total funding raised and corporate lifespans.
- **Comparison Engine**: Side-by-side autopsy comparisons showing shared Failure DNA vectors on linear comparison bars.

---

## 🛠️ Technology Stack & Architecture

Deadicorn is built with a modern, high-performance web architecture:

- **Framework**: [TanStack Start](https://tanstack.com/start) (Full-stack React with file-based routing and SSR).
- **Language**: TypeScript (Strict type safety across routes, loader data, and schemas).
- **State & Data Fetching**: TanStack Query (React Query) for robust data caching and client-server synchronization.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) using the custom **Noir & Bone** design system.
- **Motion & Transitions**: Framer Motion for high-fidelity micro-interactions and layout fades.
- **Icons**: Lucide React.
- **Build Tool**: Vite 7.

---

## 📁 Repository Directory Structure

```text
├── src/
│   ├── components/
│   │   ├── deadicorn/         # Core Deadicorn features (SiteChrome, Tombstones)
│   │   └── ui/                # Core Radix-based UI components (buttons, tabs, etc.)
│   ├── data/
│   │   └── startups.ts        # Primary database of 30+ detailed startup records
│   ├── hooks/                 # Reusable React hooks
│   ├── lib/
│   │   ├── config.server.ts   # Server-side configurations
│   │   ├── error-capture.ts   # Error catching wrappers
│   │   └── utils.ts           # Styling class helpers
│   ├── routes/
│   │   ├── __root.tsx         # Global layout frame, fonts, and base styling shell
│   │   ├── compare.tsx        # Comparative analysis route
│   │   ├── explore.tsx        # Graveyard directory route
│   │   ├── index.tsx          # Interactive landing page and dashboard
│   │   ├── lab.tsx            # Scatter plots and metrics route
│   │   ├── lessons.tsx        # Collectible lessons route
│   │   └── startup.$slug.tsx  # Dynamic detailed startup autopsy route
│   ├── server.ts              # SSR entry handler
│   ├── start.ts               # Application boot script
│   └── styles.css             # Main stylesheet & custom Noir & Bone variables
├── vite.config.ts             # Vite server and plugins bundle config
├── tsconfig.json              # TypeScript compilation rules
└── package.json               # Dependencies and development scripts
```

---

## 🎨 Design System: Noir & Bone

Deadicorn utilizes a custom-tailored dark editorial design system:

- **Background**: `#08080a` (Noir)
- **Foreground / Bone**: `#f5f0e6` (Bone Ivory)
- **Ash**: `#a89e8c` (Warm Gray / Muted Ash)
- **Signal**: `#c1272d` (Dried Blood Crimson)

The visual design is enhanced by faint grid intersections, film grain overlays, and clean typographic headers featuring Satoshi (sans-serif) and Playfair Display (serif).

---

## 🚀 Getting Started

### Prerequisites

You need **Node.js** (v22+) and either **npm** or **bun** installed.

### Installation

Install the project dependencies:

```bash
npm install
# or
bun install
```

### Running Locally (Development)

Start the development server:

```bash
npm run dev
# or
bun run dev
```

Open `http://localhost:8080` in your browser.

### Formatting & Linting

Format files using Prettier:

```bash
npm run format
```

Run static analysis using ESLint:

```bash
npm run lint
```

### Building for Production

Compile and bundle client-side and server-side SSR assets:

```bash
npm run build
```

The output will be generated in the `dist` folder.
