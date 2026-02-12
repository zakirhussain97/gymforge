<div align="center">

# 🔥 GymForge — Forge Your Body

**AI-powered workout plan generator built for lifters.**

Generate personalized gym routines tailored to your goals, experience level, and available time.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/gymforge)

</div>

---

## ⚡ Live Demo

> Deploy to Vercel and share the link!

---

## 🎯 Features

- **🤖 Smart Workout Generator** — Select your goal, experience, duration, and split to get a complete workout plan with exercises, sets, reps, and rest periods
- **📊 Goal-Based Programming** — Tailored rep ranges, rest periods, and exercise selections based on Build Muscle, Lose Fat, Endurance, Flexibility, or Stay Active
- **🏋️ 7 Workout Splits** — Push, Pull, Legs, Upper Body, Full Body, Arms & Shoulders, Core & Abs
- **🔥 Premium Dark UI** — Glassmorphism cards, fire gradients, smooth animations, and a smoky gym aesthetic
- **📱 Fully Responsive** — Optimized for ultrawide monitors, laptops, tablets, and phones down to 320px
- **🧭 Multi-Page Routing** — Hash-based SPA routing with Home, About Us, and Our Goal pages
- **⚡ Zero Dependencies** — Pure TypeScript + Vite, no heavy frameworks

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **TypeScript** | Type-safe application logic |
| **Vite** | Lightning-fast dev server & build tool |
| **Vanilla CSS** | Custom design system with CSS variables |
| **Hash Router** | Client-side page navigation (no library) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ installed
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gymforge.git
cd gymforge

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder.

---

## 📁 Project Structure

```
gymforge/
├── index.html              # Multi-page HTML (Home, About, Goal)
├── src/
│   ├── main.ts             # App entry — form logic, navbar, router init
│   ├── router.ts           # Hash-based page router
│   ├── styles/
│   │   └── main.css        # Full design system (1100+ lines)
│   ├── utils/
│   │   └── generator.ts    # Workout generation engine
│   └── types/
│       └── workout.ts      # TypeScript type definitions
├── public/                 # Static assets
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

---

## 🌐 Deploy to Vercel

1. Push this repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel auto-detects Vite — just click **Deploy**
5. Your app is live! 🎉

### Vercel Settings (auto-detected)
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `#/` | Workout generator with form, output, and hero section |
| **About Us** | `#/about` | Team story, AI/Science/Community feature cards, team section |
| **Our Goal** | `#/goal` | Mission pillars, vision, and values |

---

## 🎨 Design Highlights

- **Dark Athletic Theme** — `#0c0c0e` base with smoky texture overlays
- **Fire Gradient System** — `#ff5230` → `#ffa040` → `#ffd866` across CTAs, headings, and accents
- **Glassmorphism Cards** — Frosted glass effect with `backdrop-filter: blur(40px)`
- **7 Responsive Breakpoints** — From 320px phones to 1440px+ ultrawide monitors
- **Smooth Animations** — Page transitions, hover effects, card reveals, and loading states
- **Bebas Neue + Inter** — Athletic display font paired with clean sans-serif body text

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

---

## 📜 License

MIT License — feel free to use this project for learning, portfolios, or production.

---

<div align="center">

**Built for lifters, by [GymForge](https://github.com/YOUR_USERNAME/gymforge) 🔥**

</div>
