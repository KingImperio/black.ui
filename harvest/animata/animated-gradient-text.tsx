// SOURCE: Animata
// COMPONENT: Animated Gradient Text
// ORIGIN: https://animata.design/docs/text/animated-gradient-text
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { cn } from "@/lib/utils";

export default function AnimatedGradientText({
  className,
  children,
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-size animate-bg-position bg-linear-to-r from-yellow-500 from-30% via-yellow-700 via-50% to-pink-500 to-80% bg-size-[200%_auto] bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </div>
  );
}
