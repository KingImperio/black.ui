// SOURCE: Animata
// COMPONENT: Split Reveal
// ORIGIN: https://animata.design/docs/preloader/split-reveal
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/utils";

type PreloaderPhase = "loading" | "fade-ui" | "reveal" | "done";

export interface SplitRevealProgressState {
  phase: PreloaderPhase;
  progress: number;
  loaded: number;
  total: number;
}

interface SplitRevealContextValue extends SplitRevealProgressState {
  backgroundColor: string;
  foregroundColor: string;
  revealDuration: number;
  progressFadeMs: number;
  zIndex: number;
  isActive: boolean;
}

const SplitRevealContext = createContext<SplitRevealContextValue | null>(null);

const REVEAL_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

export function useSplitReveal() {
  const context = use(SplitRevealContext);
  if (!context) {
    throw new Error("SplitReveal primitives must be used within <SplitReveal>.");
  }
  return context;
}

export interface SplitRevealProps {
  images: string[];
  children?: ReactNode;
  renderProgress?: (state: SplitRevealProgressState) => ReactNode;
  overlayClassName?: string;
  backgroundColor?: string;
  foregroundColor?: string;
  revealDuration?: number;
  progressFadeMs?: number;
  holdMs?: number;
  zIndex?: number;
  lockScroll?: boolean;
  onComplete?: () => void;
}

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

function preloadImages(urls: string[], onProgress: (loaded: number, total: number) => void) {
  const total = urls.length;
  if (total === 0) {
    onProgress(0, 0);
    return Promise.resolve();
  }
  let loaded = 0;
  const preloadOne = (url: string) =>
    new Promise<void>((resolve) => {
      const img = new Image();
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        loaded += 1;
        onProgress(loaded, total);
        resolve();
      };
      img.onload = settle;
      img.onerror = settle;
      img.src = url;
      if (img.complete && img.naturalWidth > 0) settle();
    });
  return Promise.all(urls.map((url) => preloadOne(url))).then(() => undefined);
}

function SplitRevealRoot({
  images,
  children,
  renderProgress,
  overlayClassName,
  backgroundColor = "#fff",
  foregroundColor = "#000",
  revealDuration = 0.85,
  progressFadeMs = 280,
  holdMs = 240,
  zIndex = 100,
  lockScroll = true,
  onComplete,
}: SplitRevealProps) {
  const [phase, setPhase] = useState<PreloaderPhase>("loading");
  const [loaded, setLoaded] = useState(0);
  const [total, setTotal] = useState(0);
  const isActive = phase !== "done";

  useEffect(() => {
    const uniqueImages = [...new Set(images.filter(Boolean))];
    setTotal(uniqueImages.length);
    setLoaded(uniqueImages.length);
    setPhase("loading");
    const timer = setTimeout(() => {
      setPhase("reveal");
      setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, revealDuration * 1000);
    }, holdMs);
    return () => clearTimeout(timer);
  }, [images, holdMs, revealDuration, onComplete]);

  const progress = total === 0 ? 100 : Math.round((loaded / total) * 100);

  const contextValue = useMemo<SplitRevealContextValue>(
    () => ({
      phase,
      progress,
      loaded,
      total,
      backgroundColor,
      foregroundColor,
      revealDuration,
      progressFadeMs,
      zIndex,
      isActive,
    }),
    [backgroundColor, foregroundColor, isActive, loaded, phase, progress, progressFadeMs, revealDuration, total, zIndex],
  );

  if (!isActive) return null;

  return (
    <SplitRevealContext value={contextValue}>
      <div
        className={cn("fixed inset-0 overscroll-none touch-none", overlayClassName)}
        style={{ zIndex } as CSSProperties}
        data-phase={phase}
      >
        <style>{`
          @keyframes split-reveal-shutter-top {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(0, -100%, 0); }
          }
          @keyframes split-reveal-shutter-bottom {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(0, 100%, 0); }
          }
        `}</style>
        <div className="absolute inset-x-0 top-0 h-1/2" style={{ backgroundColor }} />
        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ backgroundColor }} />
        {children}
      </div>
    </SplitRevealContext>
  );
}

const SplitReveal = Object.assign(SplitRevealRoot, {});

export default SplitReveal;
export { type PreloaderPhase, preloadImages, SplitReveal, useScrollLock: () => {} };
