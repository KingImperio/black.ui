# uselayouts Harvest

**Source:** https://uselayouts.com  
**GitHub:** https://github.com/iurvish/uselayouts  
**License:** MIT  
**Harvested:** 2026-06-07  

## Components

| Component | File | Status |
|-----------|------|--------|
| 3D Book | `3d-book.tsx` | Complete |
| Animated Collection | `animated-collection.tsx` | Complete |
| Bento Card | `bento-card.tsx` | Complete |
| Bottom Menu | `bottom-menu.tsx` | Complete |
| Bucket | `bucket.tsx` | Complete |
| Day Picker | `day-picker.tsx` | Complete |
| Delete Button | `delete-button.tsx` | Complete |
| Discover Button | `discover-button.tsx` | Complete |
| Discrete Tabs | `discrete-tabs.tsx` | Complete |
| Dynamic Toolbar | `dynamic-toolbar.tsx` | Complete |
| Empty Testimonial | `empty-testimonial.tsx` | Complete |
| Expandable Gallery | `expandable-gallery.tsx` | Complete |
| Feature Carousel | `feature-carousel.tsx` | Complete |
| Filter Interaction | `filter-interaction.tsx` | Complete |
| Fluid Expanding Grid | `fluid-expanding-grid.tsx` | Complete |
| Folder Interaction | `folder-interaction.tsx` | Complete |
| Inline Edit | `inline-edit.tsx` | Complete |
| List Item | `list-item.tsx` | Stub only |
| Magnified Bento | `magnified-bento.tsx` | Complete |
| Morphing Input | `morphing-input.tsx` | Complete |
| Multi Step Form | `multi-step-form.tsx` | Complete |
| Pricing Card | `pricing-card.tsx` | Complete |
| Shake Testimonial Card | `shake-testimonial-card.tsx` | Complete |
| Smooth Dropdown | `smooth-dropdown.tsx` | Complete |
| Stacked List | `stacked-list.tsx` | Complete |
| Status Button | `status-button.tsx` | Complete |
| Vertical Tabs | `vertical-tabs.tsx` | Complete |

## Hooks

| Hook | File |
|------|------|
| useMeasure | `hooks-use-measure.tsx` |
| useMobile | `hooks-use-mobile.ts` |
| useOutsideClick | `hooks-use-outside-click.ts` |

## Dependencies (common)

- `motion` (framer-motion)
- `@hugeicons/core-free-icons`
- `@hugeicons/react`
- `clsx` / `tailwind-merge` (via `cn()` utility)
- `react-use-measure` (for some components)

## Notes

- All code is raw, unmodified source from uselayouts registry
- Components use `"use client"` directive (Next.js App Router)
- Import paths assume `@/components/ui/*` and `@/lib/utils` project structure
- Some components require additional shadcn dependencies (button, input, card, etc.)
