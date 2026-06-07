# UI Layout — Harvested Components

**Source:** https://www.ui-layouts.com
**GitHub:** https://github.com/ui-layouts/mcp
**License:** MIT
**Harvested:** 2026-06-07

## Components

| File | Component | Origin | Status |
|------|-----------|--------|--------|
| `sparkles.tsx` | Sparkles | https://ui-layouts.com/r/sparkles.json | raw harvest |
| `scroll-animation.tsx` | ScrollAnimation | https://ui-layouts.com/r/scroll-animation.json | raw harvest |
| `motion-number-input.tsx` | MotionNumberInput | https://ui-layouts.com/r/motion-number-input.json | raw harvest |
| `image-mouse-trail.tsx` | ImageMouseTrail | https://ui-layouts.com/r/mousetrail.json | raw harvest |
| `dual-range-slider.tsx` | DualRangeSlider | https://ui-layouts.com/r/slider.json | raw harvest |
| `align-slider.tsx` | AlignSlider | https://ui-layouts.com/r/align-slider.json | raw harvest |
| `carousel.tsx` | Carousel (AlignSlider dependency) | https://ui-layouts.com/r/align-slider.json | raw harvest |
| `marquee.tsx` | Marquee | https://ui-layouts.com/r/marquee.json | raw harvest |

## Dependencies

### sparkles
- `@tsparticles/react`
- `@tsparticles/slim`

### scroll-animation
- `motion` (framer-motion)

### motion-number-input
- `@number-flow/react`
- `lucide-react`

### image-mouse-trail
- None (vanilla React)

### dual-range-slider
- `@number-flow/react`
- `@radix-ui/react-slider`
- `lucide-react`

### align-slider + carousel
- `embla-carousel`
- `embla-carousel-react`
- `embla-carousel-class-names`
- `embla-carousel-autoplay`
- `motion` (framer-motion)
- `lucide-react`
- `next/image`

### marquee
- None (vanilla React + Tailwind CSS)

## Priority Status

| Priority Component | Harvested | File |
|--------------------|-----------|------|
| Motion Numbers | ✅ | `motion-number-input.tsx` |
| Image Mouse Trail | ✅ | `image-mouse-trail.tsx` |
| Animated Sliders | ✅ | `dual-range-slider.tsx`, `align-slider.tsx` |
| Scroll Animations | ✅ | `scroll-animation.tsx` |
| Sparkles | ✅ | `sparkles.tsx` |

## Blocked

| Component | Reason |
|-----------|--------|
| `hover-card` | Registry returned 404 |

## Notes

- All source code is unmodified from the ui-layouts.com registry
- Some components use `cn()` from `@/lib/utils` (standard Tailwind merge utility)
- `carousel.tsx` is a large dependency file required by `align-slider.tsx`
