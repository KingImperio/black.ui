# Animate UI Harvest

## Source
- **Repository**: https://github.com/imskyleen/animate-ui
- **Website**: https://animate-ui.com
- **License**: MIT
- **Harvest Date**: 2026-06-07

## Description
Animate UI is a fully animated, open-source component distribution built with React, TypeScript, Tailwind CSS, and Motion. It provides animated primitives and components that can be copied, modified, and customized directly in your codebase.

## Harvested Components

### Animate UI Primitives (11)
| Component | File | Origin |
|-----------|------|--------|
| Avatar Group | `avatar-group.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/avatar-group/index.tsx) |
| Code Block | `code-block.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/code-block/index.tsx) |
| Cursor | `cursor.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/cursor/index.tsx) |
| GitHub Stars | `github-stars.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/github-stars/index.tsx) |
| Motion Grid | `motion-grid.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/motion-grid/index.tsx) |
| Pinned List | `pinned-list.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/pinned-list/index.tsx) |
| Scroll Progress | `scroll-progress.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/scroll-progress/index.tsx) |
| Slot | `slot.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/slot/index.tsx) |
| Spring | `spring.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/spring/index.tsx) |
| Tabs | `tabs.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/tabs/index.tsx) |
| Tooltip | `tooltip.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/animate/tooltip/index.tsx) |

### Button Primitives (4)
| Component | File | Origin |
|-----------|------|--------|
| Button | `button.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/buttons/button/index.tsx) |
| Flip Button | `flip-button.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/buttons/flip/index.tsx) |
| Liquid Button | `liquid-button.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/buttons/liquid/index.tsx) |
| Ripple Button | `ripple-button.tsx` | [GitHub](https://github.com/imskyleen/animate-ui/blob/main/apps/www/registry/primitives/buttons/ripple/index.tsx) |

## Additional Components (Not Harvested)

### Text Primitives (11)
- counting-number
- gradient
- highlight
- morphing
- rolling
- rotating
- scrolling-number
- shimmering
- sliding-number
- splitting
- typing

### Effect Primitives (14)
- auto-height
- blur
- click
- effect
- fade
- highlight
- image-zoom
- magnetic
- particles
- shine
- slide
- theme-toggler
- tilt
- zoom

### Radix UI Primitives (18)
- accordion
- alert-dialog
- checkbox
- collapsible
- dialog
- dropdown-menu
- files
- hover-card
- popover
- preview-link-card
- progress
- radio-group
- sheet
- switch
- tabs
- toggle
- toggle-group
- tooltip

### Base UI Primitives (16)
- accordion
- alert-dialog
- checkbox
- collapsible
- dialog
- files
- menu
- popover
- preview-card
- preview-link-card
- progress
- radio
- switch
- tabs
- toggle
- toggle-group
- tooltip

### Headless UI Primitives (6)
- checkbox
- dialog
- disclosure
- popover
- switch
- tabs

## Dependencies
- React
- Motion (Framer Motion)
- Tailwind CSS
- @floating-ui/react
- class-variance-authority
- shiki (for code highlighting)

## Status
- **Harvested**: 88 components (including previous harvest)
- **Blocked**: 0
- **Errors**: 0
- **Remaining**: Additional text and effect primitives

## Notes
- All components use the `'use client'` directive for Next.js compatibility
- Components use the `getStrictContext` utility for type-safe context providers
- The `Slot` component is used for `asChild` pattern support
- Most components depend on the `motion` library for animations
