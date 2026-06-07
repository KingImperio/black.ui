// SOURCE: Animata
// COMPONENT: Skeleton
// ORIGIN: https://animata.design/docs/skeleton
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
