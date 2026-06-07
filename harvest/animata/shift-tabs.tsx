// SOURCE: Animata
// COMPONENT: Shift Tabs
// ORIGIN: https://animata.design/docs/tabs/shift-tabs
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import {
  Children,
  type ComponentProps,
  createContext,
  type FocusEvent,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  use,
  useState,
} from "react";
import { cn } from "@/lib/utils";

type ShiftTabsContextValue = {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  focusedIndex: number;
  setFocusedIndex: (index: number) => void;
};

const ShiftTabsContext = createContext<ShiftTabsContextValue | null>(null);

type ShiftTabSlotContextValue = {
  index: number;
};

const ShiftTabSlotContext = createContext<ShiftTabSlotContextValue | null>(null);

function useShiftTabs() {
  const context = use(ShiftTabsContext);
  if (!context) {
    throw new Error("ShiftTabs primitives must be used within <ShiftTabs>.");
  }
  return context;
}

function useShiftTabSlot() {
  const context = use(ShiftTabSlotContext);
  if (!context) {
    throw new Error("ShiftTabs.Tab must be a direct child of <ShiftTabs.List>.");
  }
  return context;
}

type ShiftTabsRootProps = {
  children: ReactNode;
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  className?: string;
};

function ShiftTabsRoot({
  children,
  defaultActiveIndex = 0,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
}: ShiftTabsRootProps) {
  const [activeIndex, setActiveIndex] = useState(activeIndexProp ?? defaultActiveIndex);
  const [focusedIndex, setFocusedIndex] = useState(0);

  return (
    <ShiftTabsContext.Provider
      value={{ activeIndex, setActiveIndex, focusedIndex, setFocusedIndex }}
    >
      <div className={className}>{children}</div>
    </ShiftTabsContext.Provider>
  );
}

type ShiftTabsListProps = ComponentProps<"nav"> & {
  "aria-label"?: string;
};

function ShiftTabsList({
  className,
  children,
  "aria-label": ariaLabel = "Tabs",
  ...props
}: ShiftTabsListProps) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useShiftTabs();
  const tabs = Children.toArray(children).filter(isValidElement);
  const count = tabs.length;

  return (
    <nav aria-label={ariaLabel} className={cn("overflow-visible", className)} {...props}>
      <div
        role="tablist"
        className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
      >
        {tabs.map((tab, index) => (
          <ShiftTabSlotContext.Provider key={tab.key ?? index} value={{ index }}>
            {tab}
          </ShiftTabSlotContext.Provider>
        ))}
      </div>
    </nav>
  );
}

function ShiftTabsLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("select-none px-1 text-center font-mono text-sm font-medium", className)}
      {...props}
    />
  );
}

type ShiftTabsTabProps = ComponentProps<"button"> & {
  label?: string;
};

function ShiftTabsTab({
  className,
  children,
  label,
  onClick,
  ...props
}: ShiftTabsTabProps) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useShiftTabs();
  const { index } = useShiftTabSlot();
  const isSelected = activeIndex === index;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      {...(label ? { "aria-label": label } : {})}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setActiveIndex(index);
        }
      }}
      className={cn(
        "rounded-lg transition-colors duration-200",
        "active:scale-[0.97] motion-reduce:active:scale-100",
        isSelected
          ? "bg-foreground border-b-2 border-b-accent"
          : "bg-transparent hover:bg-foreground",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "flex h-10 items-center justify-center rounded-md border-2 bg-background px-4",
          "transition-transform duration-200 ease-out",
          isSelected
            ? "rotate-0 border-accent text-accent"
            : "origin-top-right border-border text-foreground hover:rotate-6",
        )}
      >
        {children}
      </span>
    </button>
  );
}

const ShiftTabs = Object.assign(ShiftTabsRoot, {
  List: ShiftTabsList,
  Tab: ShiftTabsTab,
  Label: ShiftTabsLabel,
});

export default ShiftTabs;
export { ShiftTabsLabel, ShiftTabsList, ShiftTabsRoot, ShiftTabsTab, useShiftTabs };
