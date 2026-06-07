// SOURCE: Aceternity UI
// COMPONENT: Grid and Dot Backgrounds
// ORIGIN: https://github.com/aceternity/ui
// LICENSE: MIT
// STATUS: raw harvest — recovered from GitHub (previously blocked by paywall)
"use client";

import { cn } from "@/lib/utils";
import React from "react";

export function GridBackground() {
  return (
    <div className="h-screen w-full bg-white dark:bg-black flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
    </div>
  );
}

export function GridSmallBackground() {
  return (
    <div className="h-screen w-full bg-white dark:bg-black flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)] bg-[size:8px_8px]"></div>
    </div>
  );
}

export function DotBackground() {
  return (
    <div className="h-screen w-full bg-white dark:bg-black flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] bg-[size:16px_16px]"></div>
    </div>
  );
}
