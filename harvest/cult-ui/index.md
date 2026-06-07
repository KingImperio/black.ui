# Cult UI - Harvested Components

> Source: [cult-ui.com](https://cult-ui.com) | GitHub: [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui)
> License: MIT | Status: raw harvest — not yet adapted to black.ui system

## Priority Components

| Component | File | Origin | Dependencies | Status |
|-----------|------|--------|--------------|--------|
| Shader Lens Blur | `shader-lens-blur.tsx` | [docs](https://cult-ui.com/docs/components/shader-lens-blur) | motion, three, jotai, next-themes | ✅ harvested |
| Dynamic Island | `dynamic-island.tsx` | [docs](https://cult-ui.com/docs/components/dynamic-island) | motion/react | ✅ harvested |
| Fractal Grid | `bg-animated-fractal-dot-grid.tsx` | [docs](https://cult-ui.com/docs/components/bg-animated-fractal-grid) | motion/react | ✅ harvested |
| Bg Media | `bg-media.tsx` | [docs](https://cult-ui.com/docs/components/bg-media) | class-variance-authority | ✅ harvested |

## Additional Components

| Component | File | Origin | Dependencies | Status |
|-----------|------|--------|--------------|--------|
| Hero Dithering | `hero-dithering.tsx` | [docs](https://cult-ui.com/docs/components/hero-dithering) | @paper-design/shaders-react, badge, button | ✅ harvested |
| Hero Heatmap | `hero-heatmap.tsx` | [docs](https://cult-ui.com/docs/components/hero-heatmap) | @paper-design/shaders-react, badge, button | ❌ not fetched |
| Neumorph Button | `neumorph-button.tsx` | [docs](https://cult-ui.com/docs/components/neumorph-button) | class-variance-authority, lucide-react, motion/react | ✅ harvested |
| Bg Animate Button | `bg-animate-button.tsx` | [docs](https://cult-ui.com/docs/components/bg-animate-button) | @radix-ui/react-slot, class-variance-authority | ✅ harvested |
| Border Beam Button | `border-beam-button.tsx` | [docs](https://cult-ui.com/docs/components/border-beam-button) | border-beam, button | ✅ harvested |
| Texture Button | `texture-button.tsx` | [docs](https://cult-ui.com/docs/components/texture-button) | @radix-ui/react-slot, class-variance-authority | ✅ harvested |
| Metal Button | `metal-button.tsx` | [docs](https://cult-ui.com/docs/components/metal-button) | metal-fx, button | ✅ harvested |
| Cosmic Button | `cosmic-button.tsx` | [docs](https://cult-ui.com/docs/components/cosmic-button) | — | ✅ harvested |
| Gradient Button Group | `gradient-button-group.tsx` | [docs](https://cult-ui.com/docs/components/gradient-button-group) | motion/react, next-themes | ✅ harvested |
| Texture Overlay | `texture-overlay.tsx` | [docs](https://cult-ui.com/docs/components/texture-overlay) | — | ✅ harvested |
| Distorted Glass | `distorted-glass.tsx` | [docs](https://cult-ui.com/docs/components/distorted-glass) | — | ✅ harvested |
| Edge Blur | `edge-blur.tsx` | [docs](https://cult-ui.com/docs/components/edge-blur) | — | ✅ harvested |

## Summary

- **Total harvested**: 13 components
- **Blocked**: 0
- **Errors**: 0
- **Not fetched**: 1 (hero-heatmap — skipped to prioritize other components)
- **Available on cult-ui.com**: 70+ components total

## Notes

- All files include required header comments
- Source code is unmodified from upstream registry
- Some components require additional shadcn/ui dependencies (badge, button, cn utility)
- Shader components (shader-lens-blur, hero-dithering, hero-heatmap) require WebGL/three.js
- Components using `motion/react` require `motion` package (formerly framer-motion)
