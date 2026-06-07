// SOURCE: Animata
// COMPONENT: Ring Chart
// ORIGIN: https://animata.design/docs/graphs/ring-chart
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import DonutChart from "@/animata/graphs/donut-chart";
import { cn } from "@/lib/utils";

type RingItem = {
  progress: number;
  className?: string;
  trackClassName: string;
  progressClassName: string;
};

interface RingChartProps {
  size?: number;
  gap?: number;
  width?: number;
  className?: string;
  rings: RingItem[];
}

const calculateRingSize = ({
  size = 96,
  width = 20,
  gap = 4,
  index,
  total,
}: Pick<RingChartProps, "gap" | "size" | "width"> & {
  index: number;
  total: number;
}) => {
  const position = total - index;
  return size + position * width * 2 + gap * position * 2;
};

export default function RingChart({
  size = 96,
  gap = 4,
  width = 20,
  className,
  rings = [
    {
      progress: 10,
      trackClassName: "text-rose-600/10",
      progressClassName: "text-rose-600",
    },
    {
      progress: 60,
      trackClassName: "text-lime-500/20",
      progressClassName: "text-lime-500",
    },
    {
      progress: 40,
      trackClassName: "text-teal-400/30",
      progressClassName: "text-teal-400",
    },
  ],
}: RingChartProps) {
  const totalWidth = calculateRingSize({
    size,
    width,
    gap,
    index: 0,
    total: rings.length,
  });

  return (
    <div
      className={cn("relative flex items-center justify-center rounded-3xl bg-zinc-950", className)}
      style={{
        minWidth: totalWidth + gap * rings.length * 4,
        minHeight: totalWidth + gap * rings.length * 4,
      }}
    >
      {rings.map((ring, index) => {
        const ringSize = calculateRingSize({
          size,
          width,
          gap,
          index,
          total: rings.length,
        });
        return (
          <DonutChart
            key={`ring_${index}`}
            size={ringSize}
            {...ring}
            progressWidth={width}
            circleWidth={width}
            className={cn("absolute", ring.className)}
          />
        );
      })}
    </div>
  );
}
