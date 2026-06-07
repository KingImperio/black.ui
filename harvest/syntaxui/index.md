# Syntax UI — Harvested Components

**Source:** https://syntaxui.com/components
**GitHub:** https://github.com/SyntaxUI/syntaxui
**License:** MIT
**Harvested:** 2026-06-07

## Focus Areas
- Text animations
- Minimalist animated components
- Hover effects

## Components Harvested

### Text Animations
| File | Component | Description |
|------|-----------|-------------|
| `TextFlip.tsx` | TextFlip | Rotating text with 3D flip animation |
| `TextRotate.tsx` | TextRotate | Smooth text rotation with scale |
| `TextScramble.tsx` | TextScramble | Character scramble decode effect |
| `TextGradient.tsx` | TextGradient | Animated gradient text |
| `TextDrop.tsx` | TextDrop | Staggered character drop-in |
| `DropCharacters.tsx` | DropCharacters | Character-level drop animation |
| `Counter.tsx` | Counter | Animated number counter |
| `TextTicker.tsx` | TextTicker | Number ticker display |

### Hover Effects
| File | Component | Description |
|------|-----------|-------------|
| `HoverJiggleButton.tsx` | HoverJiggleButton | Jiggle animation on hover |
| `HoverPopButton.tsx` | HoverPopButton | Pop animation on hover |
| `HoverPulseButton.tsx` | HoverPulseButton | Pulse animation on hover |
| `HoverTadaButton.tsx` | HoverTadaButton | Tada animation on hover |
| `HoverVibrateButton.tsx` | HoverVibrateButton | Vibrate animation on hover |

### Buttons
| File | Component | Description |
|------|-----------|-------------|
| `Button.tsx` | Button | shadcn/ui button with variants |
| `ShimmerButton.tsx` | ShimmerButton | Shimmer gradient sweep |
| `ShineButton.tsx` | ShineButton | Shine light sweep |
| `NeubrutalismButton.tsx` | NeubrutalismButton | Neubrutalism style with shadow |
| `BounceButton.tsx` | BounceButton | Scale bounce on hover |
| `HeartbeatButton.tsx` | HeartbeatButton | Heartbeat pulse animation |
| `GradientFillButton.tsx` | GradientFillButton | Gradient fill from left |
| `3DButton.tsx` | 3DButton | 3D perspective button |
| `BorderGlowButton.tsx` | BorderGlowButton | Glowing border effect |
| `EcoModeButton.tsx` | EcoModeButton | Eco mode toggle button |
| `MagneticButton.tsx` | MagneticButton | Magnetic cursor attraction |
| `RotatingCompleteButton.tsx` | RotatingCompleteButton | Rotating completion state |
| `StarWarsButton.tsx` | StarWarsButton | Star Wars text effect |
| `StitchesButton.tsx` | StitchesButton | Stitched border style |
| `TextRevealButton.tsx` | TextRevealButton | Text reveal on hover |

### Animations
| File | Component | Description |
|------|-----------|-------------|
| `SkewedInfiniteScroll.tsx` | SkewedInfiniteScroll | Infinite scroll with skew |
| `AnimatedBadge.tsx` | AnimatedBadge | Animated badge with counter |

### Effects
| File | Component | Description |
|------|-----------|-------------|
| `BackgroundBricks.tsx` | BackgroundBricks | Brick pattern background |
| `BackgroundGrid.tsx` | BackgroundGrid | Grid pattern background |
| `BackgroundDots.tsx` | BackgroundDots | Dot pattern background |
| `BackgroundCross.tsx` | BackgroundCross | Cross pattern background |
| `BackgroundPlus.tsx` | BackgroundPlus | Plus pattern background |
| `BackgroundXO.tsx` | BackgroundXO | XO pattern background |
| `EmojiConfetti.tsx` | EmojiConfetti | Emoji confetti explosion |
| `ImageFade.tsx` | ImageFade | Image fade gradient |

### Tabs
| File | Component | Description |
|------|-----------|-------------|
| `AnimatedTabs.tsx` | AnimatedTabs | Animated tab indicator |
| `Tabs.tsx` | Tabs | Simple tab component |

### Accordion
| File | Component | Description |
|------|-----------|-------------|
| `MinimalAccordion.tsx` | MinimalAccordion | Minimal animated accordion |

### Cards
| File | Component | Description |
|------|-----------|-------------|
| `Card.tsx` | Card | shadcn/ui card component |

## Dependencies
- `framer-motion` — for animations
- `class-variance-authority` — for component variants
- `@radix-ui/react-slot` — for button composition
- Tailwind CSS — for styling

## Notes
- Components use Tailwind CSS classes
- Many require custom keyframe animations in tailwind.config.ts
- Text animations use framer-motion for smooth transitions
- Background effects use SVG patterns with mask gradients
