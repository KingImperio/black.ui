// SOURCE: Animata
// COMPONENT: Animated Timeline
// ORIGIN: https://animata.design/docs/progress/animatedtimeline
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import type React from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  date?: string;
  [key: string]: unknown;
}

interface TimelineStyles {
  lineColor: string;
  activeLineColor: string;
  dotColor: string;
  activeDotColor: string;
  dotSize: string;
  titleColor: string;
  activeTitleColor: string;
  descriptionColor: string;
  dateColor: string;
}

const defaultStyles: TimelineStyles = {
  lineColor: "#d1d5db",
  activeLineColor: "#22c55e",
  dotColor: "#d1d5db",
  activeDotColor: "#22c55e",
  dotSize: "1.5rem",
  titleColor: "inherit",
  activeTitleColor: "#22c55e",
  descriptionColor: "inherit",
  dateColor: "inherit",
};

export function AnimatedTimeline({
  events,
  className = "",
  styles: customStyles = {},
}: {
  events: TimelineEvent[];
  className?: string;
  styles?: Partial<TimelineStyles>;
}) {
  const [active, setActive] = useState<number | null>(null);
  const styles = { ...defaultStyles, ...customStyles };

  return (
    <div className={`relative py-4 ${className}`} onMouseLeave={() => setActive(null)}>
      {events.map((event, index) => {
        const isActive = active !== null && index <= active;
        return (
          <div
            key={event.id}
            className="flex last:mb-0"
            onMouseEnter={() => setActive(index)}
          >
            <div className="relative mr-4 flex flex-col items-center">
              <div
                className={cn("absolute bottom-0 top-0 w-1", index === events.length - 1 ? "hidden" : "block")}
                style={{ backgroundColor: styles.lineColor }}
              >
                <div
                  className="h-full w-full transition-transform duration-200"
                  style={{
                    backgroundColor: styles.activeLineColor,
                    transformOrigin: "top",
                    transform: active !== null && index < active ? "scaleY(1)" : "scaleY(0)",
                  }}
                />
              </div>
              <div
                className="relative z-10 rounded-full border-4 transition-all duration-200"
                style={{
                  width: styles.dotSize,
                  height: styles.dotSize,
                  borderColor: isActive ? styles.activeDotColor : styles.dotColor,
                  backgroundColor: isActive ? styles.activeDotColor : "hsl(var(--background))",
                  transform: isActive ? "scale(1.2)" : "scale(1)",
                }}
              />
            </div>
            <div className={cn("grow leading-5", index !== events.length - 1 && "mb-3")}>
              <h3
                className="text-lg font-semibold transition-colors duration-200"
                style={{ color: isActive ? styles.activeTitleColor : styles.titleColor }}
              >
                {event.title}
              </h3>
              <p style={{ color: styles.descriptionColor }}>{event.description}</p>
              <span className="text-sm" style={{ color: styles.dateColor }}>
                {event.date}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function AnimatedTimelinePage({
  events,
  title,
  containerClassName,
}: {
  events?: TimelineEvent[];
  title?: string;
  containerClassName?: string;
}) {
  const defaultEvents = [
    { id: "1", title: "Event 1", description: "Description 1", date: "2023-01-01" },
    { id: "2", title: "Event 2", description: "Description 2", date: "2023-02-01" },
    { id: "3", title: "Event 3", description: "Description 3", date: "2023-03-01" },
  ];

  return (
    <div
      className={cn(
        "container mx-auto rounded-lg bg-background px-8 pt-6 text-foreground",
        containerClassName,
      )}
    >
      <h1 className="text-2xl font-bold">{title || "Timeline"}</h1>
      <AnimatedTimeline events={events || defaultEvents} className="max-w-2xl" />
    </div>
  );
}
