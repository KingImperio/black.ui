// SOURCE: Aceternity UI
// COMPONENT: SVG Mask Effect
// ORIGIN: https://github.com/aceternity/ui
// LICENSE: MIT
// STATUS: raw harvest — recovered from GitHub (previously blocked by paywall)
"use client";
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import React, { useCallback } from "react";

export const SVGMaskEffect = () => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const { left, top } = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    },
    [mouseX, mouseY]
  );

  let maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;
  let style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex h-screen w-full items-center justify-center bg-black"
    >
      <div className="absolute inset-0 bg-slate-950/[0.95]" />
      <motion.div
        className="absolute inset-0 opacity-50 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"
        style={style}
      />
      <div className="relative z-20 flex flex-col items-center">
        <p className="text-white text-4xl font-bold">Hover over this card</p>
      </div>
    </div>
  );
};
