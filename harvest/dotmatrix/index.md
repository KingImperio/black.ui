# Dot Matrix — Loader Harvest

**Source:** https://dotmatrix.zzzzshawn.cloud  
**GitHub:** https://github.com/zzzzshawn/matrix  
**Version:** v1.5.0  
**License:** MIT  
**Status:** raw harvest — not yet adapted to black.ui system  
**Date harvested:** 2026-06-07

## Summary

- **Total loader variants:** 74
- **Square loaders:** 23
- **Circular loaders:** 20
- **Triangle loaders:** 20
- **Hex loaders:** 10
- **Icon:** 1
- **Errors:** 0
- **Blocked:** 0

## Supporting Files

Shared infrastructure (core, base, hooks, types, styles) included for reference:

| File | Path |
|------|------|
| Types | `types.ts` |
| Styles | `styles.css` |
| Index | `index.ts` |
| Base Component | `base/dot-matrix-base.tsx` |
| Core: cx | `core/cx.ts` |
| Core: color-presets | `core/color-presets.ts` |
| Core: circle-mask | `core/circle-mask.ts` |
| Core: dmx-dot-bloom | `core/dmx-dot-bloom.ts` |
| Core: grid-paths | `core/grid-paths.ts` |
| Core: hydration-inline-style | `core/hydration-inline-style.ts` |
| Core: opacity-triplet | `core/opacity-triplet.ts` |
| Core: patterns | `core/patterns.ts` |
| Core: phases | `core/phases.ts` |
| Hook: use-cycle-phase | `hooks/use-cycle-phase.ts` |
| Hook: use-prefers-reduced-motion | `hooks/use-prefers-reduced-motion.ts` |
| Hook: use-stepped-cycle | `hooks/use-stepped-cycle.ts` |

> **Note:** `core/path-wave-factory.ts` returned 404 from GitHub — may be a build artifact or dynamically generated.

---

## Square Loaders (5x5 grid)

| # | File | Display Name | Description |
|---|------|-------------|-------------|
| 1 | `dotm-square-1.tsx` | Neon Drift | Same ripple family as the icon, with a wave that sweeps from the top-right toward the bottom-left. |
| 2 | `dotm-square-2.tsx` | Pulse Ladder | Clockwise snake route: starts bottom-left up column 1, jumps to column 3 down, then column 2 up, and continues the same cycle to the right. |
| 3 | `dotm-square-3.tsx` | Core Spiral | A 4-dot tail spirals clockwise from the outer border toward the center of the 5x5 grid. |
| 4 | `dotm-square-4.tsx` | Twin Orbit | Outer ring snake moves clockwise, middle ring snake moves anticlockwise, and the center dot stays inactive. |
| 5 | `dotm-square-5.tsx` | Prism Sweep | Snake-style trail that traverses the 5x5 grid on alternating diagonals. |
| 6 | `dotm-square-6.tsx` | Flux Columns | Five simultaneous snakes: columns 1/3/5 move up while columns 2/4 move down. |
| 7 | `dotm-square-7.tsx` | Block Drop | Tetromino-like frames drop and stack in a 5x5 matrix, then flash a row-clear beat. |
| 8 | `dotm-square-8.tsx` | Strobe Stack | Each column stacks upward on a stagger (Tetris-style), the full grid blinks twice, then columns drain downward with the same stagger. |
| 9 | `dotm-square-9.tsx` | Glyph Pulse | Two synced 2x3 cells (Unicode dot order) step through clear motifs: rails, full grid, three rows, checker, horseshoes, and alternating columns. |
| 10 | `dotm-square-10.tsx` | CRT Glide | A CRT-style horizontal scanline moves down the matrix; swept rows leave a soft phosphor trail with a slight column-wise warp. |
| 11 | `dotm-square-11.tsx` | Echo Ring | Concentric diamond ripple with a soft secondary echo pulse per ring. |
| 12 | `dotm-square-12.tsx` | Origin Wave | Ripple starts at cell (2,2) and expands outward in concentric rings. |
| 13 | `dotm-square-13.tsx` | Core Rotor | Single fan blade rotating around a center hub for a clean, readable loop. |
| 14 | `dotm-square-14.tsx` | Prism Bloom | A symmetric kaleidoscope bloom cycling through clean radial motifs. |
| 15 | `dotm-square-15.tsx` | Helix Glow | Two mirrored strands with periodic bridges pulse like a compact DNA helix. |
| 16 | `dotm-square-16.tsx` | Helix Core | A narrower helix variant that stays in the center band while preserving strand/rung detail. |
| 17 | `dotm-square-17.tsx` | Half Helix | Single-strand helix variant that shows one side of the DNA wave. |
| 18 | `dotm-square-18.tsx` | Sound Bars | Equalizer-style vertical bars that pulse like live music levels. |
| 19 | `dotm-square-19.tsx` | Infinity Run | Dual counter-rotating heads trace a figure-eight with a soft crossover pulse at the center. |
| 20 | `dotm-square-20.tsx` | Mobius Run | A bright head and tail run around the outer ring; a dimmer second train stays half a lap behind. |
| 21 | `dotm-square-21.tsx` | — | Factory-based: `createPathWaveComponent` with `snakePathNormFromIndex`. |
| 22 | `dotm-square-22.tsx` | — | Factory-based: `createPathWaveComponent` with `colWaveNormFromIndex`. |
| 23 | `dotm-square-23.tsx` | — | Factory-based: `createPathWaveComponent` with `concentricRingNormFromIndex`. |

---

## Circular Loaders

| # | File | Display Name | Description |
|---|------|-------------|-------------|
| 1 | `dotm-circular-1.tsx` | Halo Drift | A circular-masked half-helix that travels diagonally from top-left to bottom-right. |
| 2 | `dotm-circular-2.tsx` | Tri Orbit | Three luminous heads orbit the circular ring at equal offsets, creating a triad chase. |
| 3 | `dotm-circular-3.tsx` | Plasma Veil | A plasma-like diagonal sweep and pulsing core weave through the circular mask for a fluid loop. |
| 4 | `dotm-circular-4.tsx` | Radar Arc | A rotating radar arm scans the circular grid with a bright beam front, soft wake trail. |
| 5 | `dotm-circular-5.tsx` | Nova Wheel | Four rotating pinwheel blades spin through the circular matrix with a glowing center. |
| 6 | `dotm-circular-6.tsx` | Phase Orb | An off-center orbiting energy point traces a phase-shifted loop, creating a drift effect. |
| 7 | `dotm-circular-7.tsx` | Gate Shift | A scanning gate flips between vertical and horizontal sweeps, producing a crisp cross pattern. |
| 8 | `dotm-circular-8.tsx` | Heart Pulse | Pulse bursts from the center with a dual-beat cadence, sending soft concentric pulses outward. |
| 9 | `dotm-circular-9.tsx` | Star Compass | A cardinal beacon pattern: N/E/S/W sectors pulse in sequence with a dim opposite echo. |
| 10 | `dotm-circular-10.tsx` | Binary Bloom | Binary-style opacity tiers pulse in modular steps so only a few cells peak at once. |
| 11 | `dotm-circular-11.tsx` | Lunar Breathe | A rotating crescent moon silhouette: bright lunar body, soft rim, and faint direct shadow. |
| 12 | `dotm-circular-12.tsx` | Arc Beacon | A stepped 8-direction beacon beam sweeps around the circle with a dim opposite echo. |
| 13 | `dotm-circular-13.tsx` | Twin Helix | A circular-masked twin-helix: mirrored side strands weave inward and outward with bridges. |
| 14 | `dotm-circular-14.tsx` | Rung Shift | A shifting DNA ladder where a bright horizontal rung steps row-by-row while side rails drift. |
| 15 | `dotm-circular-15.tsx` | Glyph Cluster | Braille-inspired grouped dot motifs cycle through rails, bridges, and cross formations. |
| 16 | `dotm-circular-16.tsx` | Rail Scan | A braille rail scanline sweeps row-by-row between left and right cells, with near-miss gaps. |
| 17 | `dotm-circular-17.tsx` | Checker Shift | Braille-biased checker phases alternate in stepped shifts, keeping rails prominent. |
| 18 | `dotm-circular-18.tsx` | Pulse Pair | Mirrored braille dot pairs pulse from top and bottom toward the center, with a crossover beat. |
| 19 | `dotm-circular-19.tsx` | Orbit Cell | A bright braille cell head orbits the inner ring with a dim tail while rail columns stay dim. |
| 20 | `dotm-circular-20.tsx` | Glyph Cycle | Distinct braille-like glyphs cycle in sequence with previous-frame ghosting for smooth transitions. |

---

## Triangle Loaders

| # | File | Display Name | Description |
|---|------|-------------|-------------|
| 1 | `dotm-triangle-1.tsx` | Core Spokes | A triangle-masked matrix where three spoke lines originate at the center and travel to the corners. |
| 2 | `dotm-triangle-2.tsx` | Altitude Wave | A soft altitude wave travels between apex and base while the center column remains bright. |
| 3 | `dotm-triangle-3.tsx` | Corner Bounce | A single head bounces between triangle corners along the perimeter path with a soft trail. |
| 4 | `dotm-triangle-4.tsx` | Vertex Chase | Three staggered heads chase around the triangle perimeter, leaving short fading tails. |
| 5 | `dotm-triangle-5.tsx` | Row Sweep | A reflected scanline sweeps from apex to base and back, animating only opacity by row. |
| 6 | `dotm-triangle-6.tsx` | Braille Beat | Triangle-masked braille dots fill down the left rail, then the right, then blink in unison. |
| 7 | `dotm-triangle-7.tsx` | Oblique Weave | Diagonal harmonics keyed on row + col: bright bands glide along oblique lines through the triangle. |
| 8 | `dotm-triangle-8.tsx` | Wing Metronome | The lower triangle splits into left and right wings that trade emphasis on a pendulum beat. |
| 9 | `dotm-triangle-9.tsx` | Corona Tier | Eight-connected distance rings from the heart cell: a bright corona sweeps outward through tiers. |
| 10 | `dotm-triangle-10.tsx` | Column Rake | A stepped head and tail snake the mask in strict column order (bottom to top per column). |
| 11 | `dotm-triangle-11.tsx` | Shelf Descent | Cosine bands keyed on Manhattan distance from the apex (not the center): energy descends in shelves. |
| 12 | `dotm-triangle-12.tsx` | Skew Drift | Traveling harmonics on `row - col` so bright ridges move along NE-SW obliques, offset by phase. |
| 13 | `dotm-triangle-13.tsx` | Serpent Zip | A stepped snake follows row-wise serpentine order (base left->right, then alternating rows). |
| 14 | `dotm-triangle-14.tsx` | Pillar Sweep | A smooth vertical beam sweeps grid columns 0-6; only triangle-masked dots respond. |
| 15 | `dotm-triangle-15.tsx` | Tripod Handoff | Brightness hands off smoothly among the three silhouette vertices (apex, left base, right base). |
| 16 | `dotm-triangle-16.tsx` | Updraft | A V-shaped thermal ridge moves through row-and-column space: brightness peaks along a rising V. |
| 17 | `dotm-triangle-17.tsx` | Infinity Trace | A stepped head and tail follow a single 10-cell path: left base up to the apex, down to right base. |
| 18 | `dotm-triangle-18.tsx` | Hollow Shell | The heart cell stays locked dim while every other triangle dot breathes together in a shell wave. |
| 19 | `dotm-triangle-19.tsx` | Pivot Ray | A Gaussian wedge of brightness rotates around the heart cell using each dot's polar angle. |
| 20 | `dotm-triangle-20.tsx` | Twin Perimeter | Two stepped heads chase the outer perimeter path half a lap apart, each with its own trail. |

---

## Hex Loaders (hexagonal dot field)

| # | File | Display Name | Description |
|---|------|-------------|-------------|
| 1 | `dotm-hex-1.tsx` | Hex Orbit | A 3-4-5-4-3 hexagonal dot field with two soft perimeter heads chasing around the edge. |
| 2 | `dotm-hex-2.tsx` | Prism Bloom | Three rotating spokes sweep through the hex field with a soft outer shell pulse between. |
| 3 | `dotm-hex-3.tsx` | Honey Gate | Two diagonal bands slide through the honeycomb from opposite sides, meeting in a center flash. |
| 4 | `dotm-hex-4.tsx` | Vertex Relay | A bright signal hands off around the hex vertices while inner echo dots answer each beat. |
| 5 | `dotm-hex-5.tsx` | Spiral Lattice | Counter-rotating spiral waves cross through the hex lattice, creating a fast corona shimmer. |
| 6 | `dotm-hex-6.tsx` | Chevron March | Smooth chevron bands flow through the hex field in a wrapped loop, keeping an organic rhythm. |
| 7 | `dotm-hex-7.tsx` | Hourglass Flip | Top and bottom bars squeeze into a bright center hourglass, then flip into side wings. |
| 8 | `dotm-hex-8.tsx` | Glyph Flip | Crisp symbolic masks flip between stars, chevrons, and rails for a snappy pixel-art feel. |
| 9 | `dotm-hex-9.tsx` | Petal Shimmer | A four-petal highlight rotates through the hex with a soft shell sheen and steady center. |
| 10 | `dotm-hex-10.tsx` | Liquid Vortex | Refined swirl bands and a slower lens highlight create a smoother liquid shimmer effect. |

---

## Icon Loader

| File | Display Name | Description |
|------|-------------|-------------|
| `dot-matrix-icon.tsx` | Dot Matrix Icon | Base icon component used as the library's branding mark. |
