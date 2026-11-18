# Ramesh AI Services — Website

Frontend-only marketing site (React 18 + Vite 5 + Tailwind 3 + Framer Motion 11 + React Router 6).
All company content comes from the *AI Services & Solutions Overview* PDF and lives in `src/data/` and `src/config/siteConfig.js`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve dist/ on http://localhost:4173
```

## Structure

```
src/
  components/
    cursor/   CursorProvider (single global pointer listener), CustomCursor, CursorGlow
    motion/   variants, Reveal, StaggerContainer, PageTransition, MagneticButton, SpotlightCard, TiltCard
    common/   Section, SectionHeading, PageHero, NetworkCanvas, AmbientBackground, StatsGrid, CTASection, …
    layout/   Header, Footer, Layout
    ui/       FeatureCard, ProcessTimeline, LifecycleFlow
    home/ industries/ contact/
  pages/      Home, About, Services, Solutions, CustomModels, Industries, Operations, Process, WhyChooseUs, Contact, NotFound
  routes/     AppRoutes (lazy routes + AnimatePresence page transitions)
  data/       PDF content: services, solutions, models, industries, operations, process, whyUs, company, navigation
  hooks/      useReducedMotion (+ useFinePointer, usePointerEffects), usePointerPosition
  styles/     design-tokens.css, cursor.css, animations.css, index.css
```

## Interaction system

- **Cursor + glow**: one `pointermove` listener in `CursorProvider`, batched with `requestAnimationFrame`; subscribers write `transform` directly — no React re-renders on mouse move. Enabled only for `(hover: hover) and (pointer: fine)` and when reduced motion is not requested.
- **Cards**: `usePointerPosition` sets `--x/--y` on the hovered card only; CSS draws the gradient border and spotlight. Optional restrained tilt (≤5°).
- **Magnetic buttons**: Framer Motion springs, max 10px pull, disabled on touch / reduced motion.
- **Contact form**: validation only. **Nothing is sent** — connect a form service or API in `ContactForm.jsx` (`onSubmit`) before going live.

## Before going live

1. Add real contact details in `src/config/siteConfig.js` (the PDF provides none; the UI shows them only when set).
2. Wire the contact form to a backend or form provider.
3. Deploy `dist/` to any static host. SPA fallbacks are included: `public/_redirects` (Netlify) and `vercel.json` (Vercel). For other hosts, rewrite all paths to `/index.html`.
