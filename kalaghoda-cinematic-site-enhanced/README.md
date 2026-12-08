# KalaGhoda Cinematic Website — Ultra Edition

A React + Vite brand website with a cinematic visual system and layered motion.

## Technology stack

- React 18 + Vite
- GSAP + ScrollTrigger for timelines and scroll-based motion
- Lenis for smooth scrolling
- Three.js for the interactive ambient particle field
- SplitType for character-by-character headline reveals
- VanillaTilt for subtle pointer-based depth
- Lucide React for interface icons
- CSS keyframes, transitions and responsive media queries

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code or a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## New motion features

- Three.js ambient gold particle field with pointer-reactive movement
- SplitType character-by-character hero headline animation
- VanillaTilt depth and glare on selected artwork panels
- Custom cursor dot and trailing ring on desktop
- Existing GSAP entrances, parallax, floating bottle and glass animations
- Lenis smooth scrolling and reduced-motion fallbacks
- WebGL fallback: the page remains usable if WebGL is unavailable

## Main files

- `src/App.jsx` — React components and animation setup
- `src/styles.css` — layout, responsive styling, and motion polish
- `src/main.jsx` — Vite entry point


## Signature 3D carousel

- Three-panel 3D coverflow layout with depth, perspective and animated transitions
- GSAP slide entrance animation and 5.2-second autoplay
- Previous / next arrows, direct pagination and progress indicator
- Pointer drag and touch swipe support
- Autoplay pauses while the pointer is over the carousel
- Responsive layouts and reduced-motion accessibility support

The carousel is implemented with React, GSAP and CSS 3D transforms; no extra carousel package is required.
