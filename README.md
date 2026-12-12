# 🎬 Prisma — Visual Arts & Cinema Studio

*More than just a web interface—this is a digital canvas for visionaries.* 🌌

Welcome to **Prisma**! This project is a premium landing page prototype crafted for creative ecosystems, visual arts studios, and cinematography. Built with a dark aesthetic, editorial typography, and smooth interactions, it brings a cinematic atmosphere straight to the browser.

---

## ✨ Features

- 🎥 **Cinematic Hero Experience:** Seamless video cross-fade transitions paired with an analog film grain jitter effect.
- 📜 **Storytelling Scroll Animations:** *Words Pull Up* and character-by-character text reveals synchronized with scroll position.
- 🕹️ **Interactive Ecosystem Cards:**
  - **Color Grading Simulator:** Real-time preview of *Warm*, *Noir*, *Cyber*, and *Raw* color grades.
  - **Immersion Capsule:** Responsive interactive tab switching.
  - **Spotlight Hover Effect:** Dynamic cursor-following highlight across feature cards.
- 💎 **Modern UI/UX:** Translucent navigation, custom scrollbars, and a curtain-style mobile menu.

---

## ⚡ Tech Stack

Prisma runs client-side with no build step or bundler required:

- **HTML5 & CSS3** – Core structure and custom animations.
- **Tailwind CSS (CDN)** – Utility-first styling.
- **Alpine.js (CDN)** – Lightweight state handling for interactive tabs and the color grading simulator.
- **Lucide Icons (CDN)** – Vector icons.
- **Vanilla JavaScript** – Video loop synchronization, *Intersection Observer* triggers, and scroll calculations.

---

## 🚀 Getting Started

1. Download or clone the repository.
2. Keep the core files together in the project directory:
   - `index.html`
   - `style.css`
   - `script.js`
3. Open `index.html` in any modern browser (Chrome, Firefox, Safari, or Edge).

---

## 🎨 Customization

- **Accent Color:** Update `primary: '#DEDBC8'` inside the Tailwind configuration in `index.html`.
- **Background Footage:** Replace the `<source>` URLs on `hero-vid-1` and `hero-vid-2` in `index.html`.
- **Copy & Icons:** Edit text directly in `index.html` and adjust icons via `data-lucide` attributes.
