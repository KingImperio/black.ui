// SOURCE: Animata
// COMPONENT: Card Stack
// ORIGIN: https://animata.design/docs/card/card-stack
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import type { LucideIcon } from "lucide-react";
import { AnimatePresence, type HTMLMotionProps, motion, type Transition } from "motion/react";
import {
  type ComponentProps,
  cloneElement,
  createContext,
  isValidElement,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/utils";

const DEFAULT_STACK_DEPTH = 3;
const DEFAULT_AUTOPLAY_INTERVAL = 4500;
const STEP_COOLDOWN_MS = 260;

const STACK_LAYER_PRESETS = [
  { y: "0%", scale: 1, rotate: 0, zIndex: 20 },
  { y: "-5%", scale: 0.84, rotate: -1, zIndex: 5 },
  { y: "-7.5%", scale: 0.72, rotate: 1, zIndex: 0 },
] as const;

const PROMOTE_SPRING: Transition = {
  type: "spring",
  visualDuration: 0.22,
  bounce: 0,
};

const PRESS_SPRING: Transition = {
  type: "spring",
  visualDuration: 0.1,
  bounce: 0,
};

const PRESS_SCALE_FACTOR = 0.985;

const THROW_SPRING: Transition = {
  type: "spring",
  visualDuration: 0.24,
  bounce: 0.06,
  restSpeed: 2,
  restDelta: 0.001,
};

export interface CardStackThrowImpulse {
  x: string;
  rotate: number;
  yVelocity: number;
  rotateVelocity: number;
}

export function createCardStackThrowImpulse(): CardStackThrowImpulse {
  const drift = Math.random() - 0.5;

  return {
    x: `${(drift * 7).toFixed(2)}%`,
    rotate: drift * 6 + (Math.random() - 0.5) * 1.5,
    yVelocity: 3.5 + Math.random() * 2.8,
    rotateVelocity: drift * 10,
  };
}

const CARD_STACK_STACK_ORIGIN = "50% 0%";
const CARD_STACK_EXIT_Y = "200%";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

export interface CardStackItem {
  id: string;
  image: string;
  title: string;
  tagline: string;
  counts?: {
    like: number;
    comment: number;
  };
}

interface CardStackContextValue {
  items: CardStackItem[];
  visibleItems: CardStackItem[];
  activeItem: CardStackItem | undefined;
  depth: number;
  isAnimating: boolean;
  pressActive: boolean;
  setPressActive: (active: boolean) => void;
  throwImpulse: CardStackThrowImpulse | null;
  advance: () => void;
  handleExitComplete: () => void;
  reducedMotion: boolean;
}

const CardStackContext = createContext<CardStackContextValue | null>(null);

export function useCardStack() {
  const context = use(CardStackContext);
  if (!context) {
    throw new Error("CardStack primitives must be used within <CardStack>.");
  }
  return context;
}

export default function CardStack({
  items,
  depth = DEFAULT_STACK_DEPTH,
  autoplay = false,
  autoplayInterval = DEFAULT_AUTOPLAY_INTERVAL,
  children,
}: {
  items: CardStackItem[];
  depth?: number;
  autoplay?: boolean;
  autoplayInterval?: number;
  children: ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const stackDepth = Math.min(Math.max(1, depth), STACK_LAYER_PRESETS.length);
  const [itemList, setItemList] = useState(items);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pressActive, setPressActive] = useState(false);
  const [throwImpulse, setThrowImpulse] = useState<CardStackThrowImpulse | null>(null);

  const visibleItems = itemList.slice(0, stackDepth);
  const activeItem = visibleItems[0];

  const rotateOne = useCallback(() => {
    setItemList((current) => {
      if (current.length <= 1) return current;
      const next = [...current];
      next.push(next.shift()!);
      return next;
    });
  }, []);

  const advance = useCallback(() => {
    if (itemList.length <= 1 || isAnimating) return;
    setIsAnimating(true);
    setThrowImpulse(createCardStackThrowImpulse());
    rotateOne();
    setTimeout(() => {
      setIsAnimating(false);
    }, STEP_COOLDOWN_MS);
  }, [itemList.length, isAnimating, rotateOne]);

  const handleExitComplete = useCallback(() => {
    // noop for now
  }, []);

  useEffect(() => {
    if (!autoplay || reducedMotion || itemList.length <= 1) return;
    const timer = setInterval(() => {
      advance();
    }, autoplayInterval);
    return () => clearInterval(timer);
  }, [autoplay, autoplayInterval, itemList.length, reducedMotion, advance]);

  const value = useMemo(
    () => ({
      items: itemList,
      visibleItems,
      activeItem,
      depth: stackDepth,
      isAnimating,
      pressActive,
      setPressActive,
      throwImpulse,
      advance,
      handleExitComplete,
      reducedMotion,
    }),
    [
      itemList,
      visibleItems,
      activeItem,
      stackDepth,
      isAnimating,
      pressActive,
      throwImpulse,
      advance,
      handleExitComplete,
      reducedMotion,
    ],
  );

  return <CardStackContext value={value}>{children}</CardStackContext>;
}
