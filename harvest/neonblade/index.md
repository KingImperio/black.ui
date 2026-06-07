# NeonBlade UI — Harvested Components

**Source:** https://neonbladeui.neuronrush.com
**GitHub:** https://github.com/vprix21/neonblade-ui
**License:** MIT
**Harvested:** 2026-06-07

## Components

| # | Component | File(s) | Category | Origin URL |
|---|-----------|---------|----------|------------|
| 1 | Holographic Terrain | `holographic-terrain.tsx` | Backgrounds | [link](https://neonbladeui.neuronrush.com/components/backgrounds/holographic-terrain) |
| 2 | Ascii Rain (Matrix Rain / ASCII Matrix) | `ascii-rain.tsx` | Backgrounds | [link](https://neonbladeui.neuronrush.com/components/backgrounds/ascii-rain) |
| 3 | Glitch Text | `glitch-text.tsx`, `glitch-text.css` | Text | [link](https://neonbladeui.neuronrush.com/components/text/glitch-text) |
| 4 | Border Beam Corner Cut Card | `border-beam-corner-cut-card.tsx`, `border-beam.css` | Cards | [link](https://neonbladeui.neuronrush.com/components/cards/border-beam-corner-cut-card) |
| 5 | Neon Glow Corner Cut Card | `neon-glow-corner-cut-card.tsx`, `neonglow-cornercut-card.css` | Cards | [link](https://neonbladeui.neuronrush.com/components/cards/neon-glow-corner-cut-card) |
| 6 | Neon Glow Text | `neon-glow.tsx`, `neon-glow-text.css` | Text | [link](https://neonbladeui.neuronrush.com/components/text/neon-glow) |
| 7 | Hexagons (Hex Grid) | `hexagons.tsx` | Backgrounds | [link](https://neonbladeui.neuronrush.com/components/backgrounds/hexagons) |
| 8 | Neon Timeline | `timeline.tsx`, `timeline.css` | Elements | [link](https://neonbladeui.neuronrush.com/components/elements/timeline) |
| 9 | Pluviophile (Rain Background) | `pluviophile.tsx` | Backgrounds | [link](https://neonbladeui.neuronrush.com/components/backgrounds/pluviophile) |
| 10 | Card Slider (Generic Carousel) | `card-slider.tsx`, `card-slider.css` | Sliders | [link](https://neonbladeui.neuronrush.com/components/sliders/card-slider) |

## Stats

- **Total components harvested:** 10
- **Total files:** 17 (10 .tsx + 7 .css)
- **Blocked:** 0
- **Errors:** 0
- **Status:** All source code extracted from GitHub raw files (unmodified)

## Dependencies

Components may require these peer dependencies:
- `react`, `react-dom` — core
- `three` — Holographic Terrain only
- `lucide-react` — Card Slider (ChevronLeft/ChevronRight icons)
- `tailwindcss` — all components use Tailwind utility classes

## Notes

- Components use `"use client"` directive (Next.js App Router compatible)
- CSS files are component-scoped with prefixed class names (`bbc-`, `ngcc-`, `gt-`, `tl-`, `cs-`, `ng-`)
- All source is raw/unmodified from the NeonBlade UI registry
- Not yet adapted to black.ui component system
