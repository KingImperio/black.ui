# Shark — Harvested Components

**Source:** https://github.com/vinibrisotti/shark
**License:** MIT
**Harvested:** 2026-06-07
**Status:** raw harvest — not yet adapted to black.ui system

## Components

| File | Component | Lines | Exports |
|------|-----------|-------|---------|
| `tour.tsx` | Tour (onboarding) | 418 | Tour, TourTrigger, TourActionTrigger, TourOverlay, TourPositioner, TourContent, TourBody, TourSpotlight, TourHeader, TourTitle, TourDescription, TourProgressText, TourClose, TourFooter, TourActions, TourPreviousStep, TourNextStep, useTourContext |
| `tree-view.tsx` | TreeView | 465 | TreeView, TreeViewLabel, TreeViewTree, TreeViewNode, TreeViewBranch, TreeViewBranchItem, TreeViewBranchIndicator, TreeViewBranchContent, TreeViewContent, TreeViewItem, TreeViewCheckbox, useTreeView, createTreeCollection, createFileIcons |
| `tags-input.tsx` | TagsInput | 281 | TagsInput, TagsInputControl, TagsInputItem, TagsInputItemPreview, TagsInputItemText, TagsInputItemDeleteTrigger, TagsInputItemInput, TagsInputInput, TagsInputClearTrigger, TagsInputRootProvider, useTagsInput, useTagsInputContext, TagsInputContext |

## Dependencies (not included)

- `@ark-ui/react` — core headless primitives
- `lucide-react` — icons
- `tailwind-variants` — variant styling (tree-view)
- Internal: `@/lib/utils` (cn), `@/registry/react/components/button`, `@/registry/react/components/dialog`, `@/registry/react/components/checkbox`, `@/registry/react/components/input-group`

## Notes

- All components use `"use client"` directive (Next.js / React Server Components compatible)
- Built on Ark UI headless primitives — high-quality a11y and keyboard handling
- Styling via Tailwind CSS + `cn()` utility + `tv()` (tree-view)
- Tour depends on Button and Dialog components from the same registry
- TagsInput depends on InputGroup component from the same registry
- TreeView depends on checkbox variants from the same registry
