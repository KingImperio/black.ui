// SOURCE: Dot Matrix
// COMPONENT: DotmSquare22
// ORIGIN: https://github.com/zzzzshawn/matrix/blob/main/loaders/loaders/dotm-square-22.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import { createPathWaveComponent } from "../core/path-wave-factory";
import { colWaveNormFromIndex } from "../core/grid-paths";
import type { DotMatrixCommonProps } from "../types";

export type DotmSquare22Props = DotMatrixCommonProps;

export const DotmSquare22 = createPathWaveComponent("DotmSquare22", ({ index }) =>
  colWaveNormFromIndex(index)
);
