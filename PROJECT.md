# 🔥 GymForge — Project Documentation

## What Is GymForge?

GymForge is a **premium workout plan generator** web application. Users select their fitness goal, experience level, available time, and preferred workout split — and the app instantly generates a complete, structured workout routine with exercises, sets, reps, and rest periods.

The app is built with **TypeScript + Vite** (zero heavy frameworks), features a **dark athletic UI** with fire gradients and glassmorphism, and uses **hash-based client-side routing** for a smooth single-page application experience.

---

## What We Built

### 🏗️ Core Application

| Component | File | What It Does |
|-----------|------|-------------|
| **Workout Engine** | `src/utils/generator.ts` | Generates workout routines based on user inputs — maps goals to rep ranges, selects exercises by split, calculates rest periods |
| **Type System** | `src/types/workout.ts` | TypeScript interfaces for `WorkoutGoal`, `ExperienceLevel`, `WorkoutDuration`, `WorkoutSplit` |
| **App Entry** | `src/main.ts` | Wires up form handlers, button logic, navbar hamburger toggle, and initializes the router |
| **Page Router** | `src/router.ts` | Hash-based SPA router — switches between Home, About Us, and Our Goal pages without full page reloads |

### 🎨 Design System

The entire UI is built with a custom CSS design system (`src/styles/main.css` — 1100+ lines):

- **Dark base** — `#0c0c0e` background with layered texture/gradient/vignette overlays
- **Fire gradient** — `#ff5230 → #ffa040 → #ffd866` used across headings, CTAs, and accents
- **Glassmorphism** — `backdrop-filter: blur(40px)` on cards and UI panels
- **7 responsive breakpoints** — Ultrawide (1440px+), Desktop (1024–1439px), Tablet (768–1023px), Large Phone (481–767px), Standard Phone (361–480px), Small Phone (321–360px), Very Small Phone (≤320px)
- **Typography** — Bebas Neue for display headings, Inter for body text (both from Google Fonts)

### 🧭 Multi-Page Architecture

Instead of cramming everything on one page, we split the app into **3 distinct pages** with a hash-based router:

| Page | Route | Content |
|------|-------|---------|
| **Home** | `#/` | Hero section + Workout generator form + Generated workout output |
| **About Us** | `#/about` | Team story, 3 feature highlight cards (AI-Powered, Science-Backed, Community-Driven), and team section (Athletes, Engineers, Designers) |
| **Our Goal** | `#/goal` | Mission statement, 4 numbered pillars (Democratize Fitness, Personalization First, Evidence-Based Training, Build Consistency), and vision section |

Each page has:
- Its own **hero section** with badge, heading, and subtitle
- **Content sections** with cards and descriptions
- A shared **footer**
- **Fade-in transition animation** when navigating

### 📱 Responsive Navbar

- **Desktop** — Horizontal nav links with fire-gradient underline on active link
- **Mobile** — Collapses into a hamburger menu that opens a glassmorphism overlay
- **Sticky** — Stays at the top with a scroll shadow effect
- **Smart closing** — Mobile menu auto-closes when a link is clicked

---

## Key Design Decisions

1. **No frameworks** — Pure TypeScript + Vite keeps the bundle tiny and fast. No React, Vue, or Angular needed for this scope.
2. **Hash routing over file-based routing** — `#/about` instead of `/about` avoids server-side configuration for Vercel/Netlify deployment.
3. **Separate pages for content** — The generator stays focused on Home; About Us and Our Goal don't clutter the tool experience.
4. **CSS-only animations** — All transitions (page reveals, card hovers, navbar effects) are CSS-driven for maximum performance.
5. **Inline critical CSS** — Dark background is inlined in `<style>` tags to prevent the Flash of Unstyled Content (FOUC).

---

## How to Deploy

### Vercel (Recommended)
1. Push repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Vercel auto-detects Vite → click **Deploy**
5. Done! Share the URL for testing

### Local Development
```bash
npm install
npm run dev    # → http://localhost:5173/
```

### Production Build
```bash
npm run build  # → outputs to dist/
```

---

## Tech Stack Summary

- **Language:** TypeScript
- **Build Tool:** Vite 6
- **Styling:** Vanilla CSS (custom design system)
- **Routing:** Custom hash-based router (zero dependencies)
- **Fonts:** Google Fonts (Bebas Neue + Inter)
- **Deployment:** Vercel-ready (auto-detected Vite preset)
