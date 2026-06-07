# Eldora UI Harvest

**Source**: [Eldora UI](https://eldoraui.site) | [GitHub](https://github.com/karthikmudunuri/eldoraui)
**License**: MIT
**Harvest Date**: 2026-06-07
**Status**: Raw harvest — not yet adapted to black.ui system

## Components Harvested

| # | Component | File | Category |
|---|-----------|------|----------|
| 1 | Cobe Globe | `cobe-globe.tsx` | Interactive 3D |
| 2 | Holographic Card | `holographic-card.tsx` | Cards |
| 3 | Blur In Text | `blur-in-text.tsx` | Text Animations |
| 4 | Dock Text | `dock-text.tsx` | Text Animations |
| 5 | Fade Text | `fade-text.tsx` | Text Animations |
| 6 | Word Pull Up Text | `word-pull-up-text.tsx` | Text Animations |
| 7 | Wavy Text | `wavy-text.tsx` | Text Animations |
| 8 | Letter Pull Up Text | `letter-pull-up-text.tsx` | Text Animations |
| 9 | Multi Direction Slide Text | `multi-direction-slide-text.tsx` | Text Animations |
| 10 | Scale Letter Text | `scale-letter-text.tsx` | Text Animations |
| 11 | Separate Away Text | `seperate-away-text.tsx` | Text Animations |
| 12 | Gradual Spacing Text | `gradual-spacing-text.tsx` | Text Animations |
| 13 | Font Weight Text | `font-weight-text.tsx` | Text Animations |
| 14 | Grid | `grid.tsx` | Layout |
| 15 | Animated List | `animated-list.tsx` | Animation |
| 16 | Animated Badge | `animated-badge.tsx` | UI |
| 17 | Card Flip Hover | `card-flip-hover.tsx` | Cards |
| 18 | Terminal | `terminal.tsx` | UI |
| 19 | Animated Frameworks | `animated-frameworks.tsx` | Animation |
| 20 | Live Button | `live-button.tsx` | Buttons |
| 21 | Animated Shiny Button | `animated-shiny-button.tsx` | Buttons |
| 22 | Hacker Background | `hacker-background.tsx` | Backgrounds |
| 23 | Novatrix Background | `novatrix-background.tsx` | Backgrounds |
| 24 | Photon Beam | `photon-beam.tsx` | Backgrounds |
| 25 | Integrations | `integrations.tsx` | UI |
| 26 | Marquee | `marquee.tsx` | Animation |
| 27 | GitHub Inline Comments | `github-inline-comments.tsx` | UI |
| 28 | Map | `map.tsx` | Interactive |
| 29 | Logo Timeline | `logo-timeline.tsx` | Animation |
| 30 | Testimonial Slider | `testimonal-slider.tsx` | UI |
| 31 | Browser | `browser.tsx` | Mockups |
| 32 | Safari Browser | `safari-browser.tsx` | Mockups |
| 33 | iPad | `ipad.tsx` | Mockups |
| 34 | iPhone 17 Pro | `iphone-17-pro.tsx` | Mockups |
| 35 | MacBook Pro | `macbook-pro.tsx` | Mockups |
| 36 | Clerk OTP | `clerk-otp.tsx` | UI |

## Priority Components Status

- ✅ Globe (`cobe-globe.tsx`) — Interactive 3D globe with multiple variants
- ✅ Spotlight Card → Harvested as `holographic-card.tsx` (similar component)
- ✅ Text Animations — 11 text animation components harvested
- ✅ Bento Grids → `grid.tsx` (flexible grid component)
- ❌ Hero Sections — Not found in Eldora UI

## Dependencies

- `motion/react` (Framer Motion)
- `cobe` (3D Globe)
- `react-spring`
- `ogl` (WebGL)
- `three.js`
- `@headlessui/react`
- `lucide-react`
- `next/image`, `next/link`
- `clsx`, `tailwind-merge`
- `@/lib/utils` (cn utility)
- `@/components/ui/*` (shadcn/ui components)

## Notes

- All components use "use client" directive (React Server Components compatible)
- Most components use Tailwind CSS for styling
- Some components have external dependencies (cobe, ogl, three.js)
- Components are unmodified from source
- Header added to each file per requirements