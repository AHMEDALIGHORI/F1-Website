<div align="center">

<!-- Animated Header Banner -->
<img src="public/readme-banner.png" alt="Formula 1 Racing Website" width="100%" />

<!-- Animated Typing Title -->
<br/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Outfit&weight=800&size=40&duration=3000&pause=1000&color=E10600&center=true&vCenter=true&width=700&height=70&lines=%F0%9F%8F%8E%EF%B8%8F+Formula+1+Racing;S%C3%A3o+Paulo+Grand+Prix+2026;Premium+Web+Experience)](https://git.io/typing-svg)

<br/>

<!-- Animated Badges -->
<a href="#"><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
<a href="#"><img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
<a href="#"><img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
<a href="#"><img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
<a href="#"><img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" /></a>

<br/><br/>

<!-- Status Badges -->
![GitHub stars](https://img.shields.io/github/stars/your-username/formula-1-website?style=social)
![License](https://img.shields.io/badge/license-MIT-E10600?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-E10600.svg?style=flat-square)
![Build](https://img.shields.io/badge/build-passing-00d26a?style=flat-square)
![Version](https://img.shields.io/badge/version-1.0.0-E10600?style=flat-square)

<br/>

> *"Racing, competing, it's in my blood."* — **Ayrton Senna**

</div>

---

<br/>

## 🏁 About The Project

<table>
<tr>
<td width="50%">

An **ultra-premium, single-page Formula 1 website** inspired by modern racing dashboards. Built with cutting-edge animation libraries to deliver a cinematic, SaaS-level experience featuring **live race data**, **driver profiles**, **track maps**, and **legends tributes**.

Every micro-interaction is designed to feel **smooth, premium, and responsive** — from the GSAP-powered letter-by-letter title reveal to the 3D tilt driver cards with spring physics.

</td>
<td width="50%">

<img src="public/screenshot-stats.png" alt="Race Statistics" width="100%" style="border-radius: 12px;" />

</td>
</tr>
</table>

<br/>

---

<br/>

## ✨ Premium Features

<div align="center">

|  | Feature | Technology | Description |
|:--:|:--|:--|:--|
| 🎬 | **GSAP Title Reveal** | GSAP | Letter-by-letter 3D rotation entrance animation |
| 🧊 | **Liquid Glass UI** | CSS | Glassmorphism cards with `backdrop-filter: blur(20px)` |
| 🎯 | **3D Tilt Cards** | Framer Motion | Perspective transforms following mouse movement |
| 🧲 | **Magnetic Buttons** | Framer Motion | Spring-physics buttons that follow your cursor |
| 🌊 | **Smooth Scroll** | Lenis | Buttery-smooth scroll with GSAP ScrollTrigger sync |
| 📊 | **Animated Counters** | Framer Motion | Numbers animate from 0 → target on scroll reveal |
| 🗺️ | **SVG Track Draw** | GSAP ScrollTrigger | Circuit path draws as you scroll |
| 🌌 | **Parallax Layers** | Framer Motion | Multi-layer depth illusion on scroll |
| 🔥 | **Custom Cursor** | Framer Motion | Lag-follow trail with hover scaling |
| 🎨 | **Aurora Gradient** | CSS Animation | Animated gradient orbs with `hue-rotate` |
| ⚡ | **Scroll Reveals** | Framer Motion | Staggered fade-up with blur transitions |
| 🏆 | **Live Race Indicator** | CSS | Pulsing red dot with real-time feel |

</div>

<br/>

---

<br/>

## 🖼️ Screenshots

<div align="center">

### 📊 Live Race Statistics
<img src="public/screenshot-stats.png" alt="Live Stats Section" width="90%" style="border-radius: 12px;" />

<br/><br/>

### 🏎️ Driver Cards & Results
<img src="public/screenshot-drivers.png" alt="Drivers Section" width="90%" style="border-radius: 12px;" />

</div>

<br/>

---

<br/>

## 🛠️ Tech Stack

<div align="center">

```
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   ⚛️  React           →  UI Components & State            ║
║   ⚡  Vite            →  Lightning-fast Build Tool         ║
║   🎨  Tailwind CSS    →  Utility-first Styling             ║
║   🎬  Framer Motion   →  Spring Animations & Gestures      ║
║   🟢  GSAP            →  Timeline & ScrollTrigger          ║
║   🌊  Lenis           →  Premium Smooth Scroll             ║
║   🔤  Outfit + Inter  →  Premium Typography                ║
║   💻  JetBrains Mono  →  Monospace Stats Display           ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

</div>

<br/>

---

<br/>

## 📁 Project Structure

```
formula-1-website/
│
├── 📄 index.html                 # SEO-optimized entry point
├── ⚙️ vite.config.js             # Vite + Tailwind configuration
│
├── 📂 public/
│   ├── 🏎️ car1.webp              # Hero — Audi F1 on track
│   ├── 📱 car2.webp              # Mobile views composite
│   ├── 🔲 car3.webp              # Grid layout — top-down car
│   ├── 📊 car4.webp              # Race tracker dashboard
│   ├── 📱 car5.webp              # Mobile app screens
│   └── 🏆 car6.webp              # Ayrton Senna tribute
│
└── 📂 src/
    ├── 📄 App.jsx                # Main layout assembly
    ├── 📄 main.jsx               # React 18 entry
    ├── 🎨 index.css              # Design system & animations
    │
    ├── 📂 components/
    │   ├── ✨ AnimatedCounter.jsx  # Spring-based number animation
    │   ├── 🔮 CustomCursor.jsx    # Lag-follow cursor with trail
    │   ├── 🧊 GlassCard.jsx      # 3D tilt glassmorphism card
    │   ├── 🧲 MagneticButton.jsx  # Mouse-following button
    │   ├── 🧭 Navbar.jsx         # Sticky glass navbar + live dot
    │   └── 👁️ ScrollReveal.jsx   # Stagger scroll animation
    │
    ├── 📂 sections/
    │   ├── 🏠 Hero.jsx           # Full-bleed parallax hero
    │   ├── 📊 LiveStats.jsx      # Animated stat cards
    │   ├── 🏁 RacePositions.jsx  # Position timeline + track line
    │   ├── 👨‍✈️ Drivers.jsx        # Driver profile grid
    │   ├── 🗺️ TrackMap.jsx       # SVG circuit with scroll-draw
    │   ├── 🖼️ CarGallery.jsx     # Parallax image gallery
    │   ├── 🏆 Legends.jsx        # Senna tribute section
    │   └── 📋 Footer.jsx         # Dark footer with newsletter
    │
    └── 📂 hooks/
        ├── 🌊 useLenis.js        # Smooth scroll initialization
        └── 🖱️ useMousePosition.js # Mouse tracking for effects
```

<br/>

---

<br/>

## 🚀 Quick Start

```bash
# 1️⃣ Clone the repository
git clone https://github.com/your-username/formula-1-website.git

# 2️⃣ Navigate to project
cd formula-1-website

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start development server
npm run dev

# 5️⃣ Open in browser
# → http://localhost:5173
```

<br/>

---

<br/>

## 🎨 Design System

<div align="center">

### Color Palette

| Swatch | Name | Value | Usage |
|:--:|:--|:--|:--|
| 🟥 | **F1 Red** | `#E10600` | Primary accent, CTAs, live indicator |
| ⬛ | **Deep Black** | `#07070D` | Page background |
| 🌑 | **Surface** | `#141422` | Card backgrounds |
| 🪟 | **Glass** | `rgba(255,255,255,0.04)` | Glassmorphism panels |
| 🟢 | **Green** | `#00D26A` | Positive deltas, gaining |
| 🟡 | **Yellow** | `#FFD000` | Caution, points |
| 🟠 | **Orange** | `#FF8C00` | Sector 2, warnings |

### Typography

| Font | Weight | Usage |
|:--|:--|:--|
| **Outfit** | 300–900 | Headings, titles, large numbers |
| **Inter** | 300–700 | Body text, descriptions |
| **JetBrains Mono** | 400–700 | Lap times, stats, monospace data |

</div>

<br/>

---

<br/>

## 🎯 Animation Architecture

```mermaid
graph TD
    A[🌊 Lenis Smooth Scroll] --> B[📜 GSAP ScrollTrigger]
    B --> C[🎬 Hero Title Reveal]
    B --> D[✏️ SVG Track Draw]
    B --> E[📸 Parallax Layers]
    
    F[⚛️ Framer Motion] --> G[🧊 3D Tilt Cards]
    F --> H[🧲 Magnetic Buttons]
    F --> I[👁️ Scroll Reveals]
    F --> J[📊 Animated Counters]
    F --> K[🔮 Custom Cursor]
    
    L[🎨 CSS Keyframes] --> M[🌈 Aurora Gradient]
    L --> N[💫 Float Animation]
    L --> O[🔴 Live Pulse Dot]
    L --> P[✨ Shimmer Effect]

    style A fill:#0055FF,stroke:#333,color:#fff
    style F fill:#E10600,stroke:#333,color:#fff
    style L fill:#88CE02,stroke:#333,color:#fff
```

<br/>

---

<br/>

## 🏎️ Sections Overview

| # | Section | Key Animation | Description |
|:--:|:--|:--|:--|
| 1 | **Hero** | GSAP letter reveal + parallax | Full-viewport Audi F1 car with aurora gradient |
| 2 | **Live Stats** | Animated counters + stagger | Max speed, lap time, points, lap progress cards |
| 3 | **Race Positions** | GSAP line draw + scale-in | P1–P5 timeline with driver avatars |
| 4 | **Drivers** | 3D tilt + scroll reveal | Leclerc, Hamilton, Bortoleto, Ocon cards |
| 5 | **Track Map** | SVG path draw on scroll | Interlagos circuit with sector dots |
| 6 | **Car Gallery** | Parallax + hover zoom | Multi-angle car showcases |
| 7 | **Legends** | Deep parallax + blur fade | Ayrton Senna tribute with career stats |
| 8 | **Footer** | Stagger reveal | Newsletter, links, social media |

<br/>

---

<br/>

## 📱 Responsive Design

<div align="center">

| Breakpoint | Layout | Features |
|:--|:--|:--|
| 🖥️ **Desktop** (1440px+) | Full grid, all effects | 3D tilt, custom cursor, full parallax |
| 💻 **Laptop** (1024px) | Adapted grid | All animations active |
| 📱 **Tablet** (768px) | Stacked layout | Hamburger nav, simplified grid |
| 📲 **Mobile** (375px) | Single column | Touch optimized, no custom cursor |

</div>

<br/>

---

<br/>

## ⚡ Performance

- ✅ **60fps animations** — Spring physics, GPU-accelerated transforms
- ✅ **Lazy scroll triggers** — Animations only fire when sections enter viewport
- ✅ **Optimized images** — WebP format with proper `object-fit`
- ✅ **Lenis + GSAP sync** — Single RAF loop for all scroll animations
- ✅ **`will-change` hints** — Browser paint optimization for animated elements

<br/>

---

<br/>

<div align="center">

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

<br/>

## 📄 License

This project is [MIT](./LICENSE) licensed.

<br/>

---

<br/>

### ⭐ Star this repo if you like it!

<br/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=14&duration=4000&pause=1000&color=E10600&center=true&vCenter=true&width=435&lines=Built+with+%E2%9D%A4%EF%B8%8F+and+a+lot+of+%F0%9F%8F%8E%EF%B8%8F;Powered+by+React+%2B+Framer+Motion+%2B+GSAP;60fps+premium+animations+everywhere;%22If+you+no+longer+go+for+a+gap...%22)](https://git.io/typing-svg)

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=E10600&height=120&section=footer&text=&fontSize=0" width="100%" />

</div>


## Suggested GitHub Topics

~~~text
react vite frontend web-app tailwindcss website landing-page
~~~

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
