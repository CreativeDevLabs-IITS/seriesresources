# THE WEB — Living in the IT Era

An interactive, cinematic report on the evolution of the World Wide Web — from the
read-only Web 1.0, through the social Web 2.0, to the emerging semantic and
decentralized Web 3.0 — built as a scroll-driven presentation for a college IT class.

## Stack

- React + Vite
- GSAP (ScrollTrigger, Observer, SplitText)
- Lenis for smooth scrolling
- Lucide React for icons
- Plain CSS3 (custom properties, glassmorphism, gradients)

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build   # production build to dist/
npm run preview # preview the production build locally
```

## Structure

- `src/components/sections/` — one file per report section (Hero, Introduction,
  How It Works, the Web 1.0 → 3.0 chapters, Evolution comparison, Web Today,
  Conclusion, References & Q&A).
- `src/components/ui/` — reusable primitives (horizontal pinned scroll, reveal
  text, glass cards, nav, network background canvas, etc).
- `src/context/SectionContext.jsx` — registers sections for the floating nav,
  scroll progress bar, and keyboard navigation.
- `src/hooks/useLenis.js` — wires Lenis smooth scrolling into GSAP's ticker and
  ScrollTrigger.
- `src/lib/gsap.js` — central GSAP plugin registration.

## Notes

- Horizontal pinned chapters (Web 1.0 / 2.0 / 3.0 and the Evolution comparison)
  automatically fall back to a plain vertical stack on narrow screens.
- Respects `prefers-reduced-motion`.
- Use arrow keys / Page Up / Page Down to jump between chapters; the floating
  nav (top left) lists every chapter for quick access during a live
  presentation.
