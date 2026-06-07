// SOURCE: Animata
// COMPONENT: Tilted Cover
// ORIGIN: https://animata.design/docs/image/tilted-cover
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface TiltedCoverProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "left" | "right";
  cover?: ReactNode;
  tiltCover?: boolean;
  children?: ReactNode;
  image?: React.ComponentPropsWithoutRef<"img">;
}

export default function TiltedCover({
  children,
  direction = "left",
  tiltCover = true,
  cover,
  image,
}: TiltedCoverProps) {
  const tiltLeft = direction === "left";
  const factor = tiltLeft ? 1 : -1;

  return (
    <div className="flex h-64 w-52 items-center justify-center overflow-hidden">
      <div className="group/tilt relative h-52 w-40">
        <div
          className="border-box pointer-events-none relative h-full w-full overflow-hidden rounded-xl border bg-background transition-all duration-500 ease-slow group-hover/tilt:transform-none! dark:border-zinc-700"
          style={{
            transform: `perspective(400px) rotateY(${factor * 20}deg) scale(0.85) translateX(${-factor * 20}%)`,
          }}
        >
          {children}
          <div className="absolute inset-0 h-full w-full bg-gray-400/10 transition-all group-hover/tilt:bg-transparent" />
        </div>

        <div
          className={cn(
            "border-box pointer-events-none absolute inset-0 h-full w-full rounded-xl border-[6px] bg-white transition-all delay-75 duration-500 ease-slow group-hover/tilt:transform-none! group-hover/tilt:opacity-0 dark:bg-gray-800",
            {
              "group-hover/tilt:left-[200%]": tiltLeft,
              "group-hover/tilt:-left-[200%]": !tiltLeft,
            },
          )}
          style={{
            transform: tiltCover ? `perspective(400px) rotateY(${factor * 20}deg)` : undefined,
          }}
        >
          <div className="h-full w-full rounded-md object-cover">
            {image ? (
              <img
                src=""
                alt=""
                {...image}
                className={cn("h-full w-full rounded-md object-cover", image?.className)}
              />
            ) : (
              cover
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
