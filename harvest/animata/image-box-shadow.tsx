// SOURCE: Animata
// COMPONENT: image-box-shadow
// ORIGIN: https://github.com/codse/animata
// CATEGORY: image
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import type { ImgHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface ZoomImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  shadowSize?: string;
  shadowColor?: string;
}

export default function ShadowImage({
  className,
  shadowSize = "lg",
  shadowColor = "green-400",
  ...props
}: ZoomImageProps) {
  return (
    <div className="flex h-52 w-52 gap-7">
      <img
        alt=""
        {...props}
        className={cn(
          "mx-auto h-auto max-w-sm cursor-pointer rounded-md shadow-none transition-shadow duration-300",
          shadowSize,
          shadowColor,
          className,
        )}
      />
    </div>
  );
}
