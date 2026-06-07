// SOURCE: Dot Matrix
// COMPONENT: DotmSquare21
// ORIGIN: https://github.com/zzzzshawn/matrix/blob/main/loaders/loaders/dotm-square-21.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import { createPathWaveComponent } from "../core/path-wave-factory";
import { snakePathNormFromIndex } from "../core/grid-paths";
import type { DotMatrixCommonProps } from "../types";

export type DotmSquare21Props = DotMatrixCommonProps;

export const DotmSquare21 = createPathWaveComponent("DotmSquare21", ({ index }) =>
  snakePathNormFromIndex(index)
);
