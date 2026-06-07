// SOURCE: Animata
// COMPONENT: Gooey Tabs
// ORIGIN: https://animata.design/docs/tabs/gooey-tabs
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import {
  Children,
  type ComponentProps,
  createContext,
  type FocusEvent,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
} from "react";
import { cn } from "@/lib/utils";

type GooeyTabsContextValue = {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  focusedIndex: number;
  setFocusedIndex: (index: number) => void;
  filterId: string;
  intensity: number;
  contrast: number;
  lightness: number;
};

const GooeyTabsContext = createContext<GooeyTabsContextValue | null>(null);

type GooeyTabSlotContextValue = {
  index: number;
  count: number;
};

const GooeyTabSlotContext = createContext<GooeyTabSlotContextValue | null>(null);

function useGooeyTabs() {
  const context = use(GooeyTabsContext);
  if (!context) {
    throw new Error("GooeyTabs primitives must be used within <GooeyTabs>.");
  }
  return context;
}

function useGooeyTabSlot() {
  const context = use(GooeyTabSlotContext);
  if (!context) {
    throw new Error("GooeyTabs.Tab must be a direct child of <GooeyTabs.List>.");
  }
  return context;
}

function GooeyFilter({
  filterId,
  intensity,
  contrast,
  lightness,
  className,
  children,
}: {
  filterId: string;
  intensity: number;
  contrast: number;
  lightness: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{ filter: `url(#${filterId})`, isolation: "isolate" }}
      className={cn("relative flex flex-wrap rounded-sm", className)}
    >
      <svg aria-hidden className="absolute size-0" xmlns="http://www.w3.org/2000/svg">
        <title>Gooey filter</title>
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={intensity} result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${contrast} ${lightness}`}
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}

type GooeyTabsRootProps = {
  children: ReactNode;
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  intensity?: number;
  contrast?: number;
  lightness?: number;
  className?: string;
};

function GooeyTabsRoot({
  children,
  defaultActiveIndex = 0,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  intensity = 6,
  contrast = 18,
  lightness = -7,
  className,
}: GooeyTabsRootProps) {
  const [activeIndex, setActiveIndex] = useState(activeIndexProp ?? defaultActiveIndex);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const filterId = `gooey-tabs-${useId().replace(/:/g, "")}`;

  return (
    <GooeyTabsContext.Provider
      value={{
        activeIndex,
        setActiveIndex,
        focusedIndex,
        setFocusedIndex,
        filterId,
        intensity,
        contrast,
        lightness,
      }}
    >
      <div className={className}>{children}</div>
    </GooeyTabsContext.Provider>
  );
}

import { useState } from "react";

type GooeyTabsListProps = ComponentProps<"nav"> & {
  "aria-label"?: string;
};

function GooeyTabsList({
  className,
  children,
  "aria-label": ariaLabel = "Tabs",
  ...props
}: GooeyTabsListProps) {
  const { activeIndex, setActiveIndex, setFocusedIndex, filterId, intensity, contrast, lightness } =
    useGooeyTabs();
  const tabs = Children.toArray(children).filter(isValidElement);
  const count = tabs.length;

  return (
    <GooeyFilter
      filterId={filterId}
      intensity={intensity}
      contrast={contrast}
      lightness={lightness}
      className={cn({ "px-0": activeIndex !== -1 }, className)}
    >
      <nav aria-label={ariaLabel} className="overflow-visible" {...props}>
        <div role="tablist" className="flex flex-wrap">
          {tabs.map((tab, index) => (
            <GooeyTabSlotContext.Provider key={tab.key ?? index} value={{ index, count }}>
              {tab}
            </GooeyTabSlotContext.Provider>
          ))}
        </div>
      </nav>
    </GooeyFilter>
  );
}

function GooeyTabsIcon({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 empty:hidden [&_svg]:size-6", className)}
      {...props}
    />
  );
}

function GooeyTabsLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("min-w-0 overflow-hidden select-none whitespace-nowrap text-sm", className)}
      {...props}
    />
  );
}

type GooeyTabsTabProps = Omit<HTMLMotionProps<"button">, "children"> & {
  color: string;
  label?: string;
  children?: ReactNode;
};

function GooeyTabsTab({
  color,
  label,
  className,
  children,
  onClick,
  ...props
}: GooeyTabsTabProps) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useGooeyTabs();
  const { index, count } = useGooeyTabSlot();
  const isSelected = activeIndex === index;

  return (
    <motion.button
      type="button"
      role="tab"
      aria-selected={isSelected}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setActiveIndex(index);
        }
      }}
      className={cn(
        "relative grid h-10 cursor-pointer items-center overflow-visible text-white",
        "transition-[padding,margin] duration-200 ease-in-out",
        isSelected ? "px-4" : "px-2",
        color,
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

const GooeyTabs = Object.assign(GooeyTabsRoot, {
  List: GooeyTabsList,
  Tab: GooeyTabsTab,
  Icon: GooeyTabsIcon,
  Label: GooeyTabsLabel,
});

export default GooeyTabs;
export { GooeyTabsIcon, GooeyTabsLabel, GooeyTabsList, GooeyTabsRoot, GooeyTabsTab, useGooeyTabs };
