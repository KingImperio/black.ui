// SOURCE: Luminescent
// COMPONENT: utils
// ORIGIN: https://github.com/axvrma/luminescent
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
