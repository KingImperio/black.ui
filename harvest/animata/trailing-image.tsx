// SOURCE: Animata
// COMPONENT: Trailing Image
// ORIGIN: https://animata.design/docs/image/trailing-image
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

"use client";

import { motion, useAnimation } from "motion/react";
import {
  createRef,
  forwardRef,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";

import { useMousePosition } from "@/hooks/use-mouse-position";
import { cn, getDistance, lerp } from "@/lib/utils";

interface AnimatedImageRef {
  show: ({
    x,
    y,
    newX,
    newY,
    zIndex,
  }: {
    x: number;
    y: number;
    zIndex: number;
    newX: number;
    newY: number;
  }) => void;
  isActive: () => boolean;
}

interface AnimatedImageProps {
  src: string;
  onActivityChange?: (delta: number) => void;
}

const AnimatedImage = forwardRef<AnimatedImageRef, AnimatedImageProps>(
  ({ src, onActivityChange }, ref) => {
    const controls = useAnimation();
    const isRunning = useRef(false);
    const onActivityChangeRef = useRef(onActivityChange);
    onActivityChangeRef.current = onActivityChange;

    useImperativeHandle(ref, () => ({
      isActive: () => isRunning.current,
      show: async ({
        x,
        y,
        newX,
        newY,
        zIndex,
      }: {
        x: number;
        y: number;
        zIndex: number;
        newX: number;
        newY: number;
      }) => {
        controls.stop();

        controls.set({
          opacity: isRunning.current ? 1 : 0.75,
          zIndex,
          x,
          y,
          scale: 1,
          transition: { ease: "circOut" },
        });

        isRunning.current = true;
        onActivityChangeRef.current?.(1);

        try {
          await controls.start({
            opacity: 1,
            x: newX,
            y: newY,
            scale: 1,
            transition: { duration: 0.9, ease: "circOut" },
          });

          await Promise.all([
            controls.start({
              x: newX,
              y: newY,
              scale: 0.1,
              transition: { duration: 1, ease: "easeInOut" },
            }),
            controls.start({
              opacity: 0,
              transition: { duration: 1.1, ease: "easeOut" },
            }),
          ]);
        } finally {
          isRunning.current = false;
          onActivityChangeRef.current?.(-1);
        }
      },
    }));

    return (
      <motion.img
        initial={{ opacity: 0, scale: 1 }}
        animate={controls}
        src={src}
        alt=""
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute h-56 w-44 -translate-x-1/2 -translate-y-1/2 select-none object-cover"
      />
    );
  },
);

AnimatedImage.displayName = "AnimatedImage";

const DEFAULT_IMAGES = [
  "https://assets.lummi.ai/assets/Qma1aBRXFsApFohRJrpJczE5QXGY6HhHKz24ybuw1khbou?auto=format&w=500",
  "https://assets.lummi.ai/assets/QmZBpAeh18DHxVNEEcJErt1UXGjZYCedSidJ6cybrDZdeS?auto=format&w=500",
  "https://assets.lummi.ai/assets/QmbMZFEfk2qwQkkmXYncpvHapkNQF5HuTrcascJC7edpfW?auto=format&w=500",
  "https://assets.lummi.ai/assets/QmXm6HVi3wwGy3jaCmECfoL8AULPerjQQh6abKTVhFMewK?auto=format&w=500",
  "https://assets.lummi.ai/assets/QmRy3tpFDCbgA3CQgRpySTGN6tNdomQE96rMpV31HeBUUd?auto=format&w=500",
];

export interface TrailingImageProps {
  images?: string[];
  className?: string;
  children?: ReactNode;
  threshold?: number;
  edgeToEdge?: boolean;
  layerOnly?: boolean;
  contained?: boolean;
  contentClassName?: string;
  excludeRefs?: RefObject<HTMLElement | null>[];
  maxTrailZIndex?: number;
}

export default function TrailingImage({
  images = DEFAULT_IMAGES,
  className,
  children,
  threshold = 50,
  edgeToEdge = false,
  layerOnly = false,
  contained = false,
  contentClassName,
  excludeRefs = [],
  maxTrailZIndex,
}: TrailingImageProps) {
  const resolvedImages = images.length > 0 ? images : DEFAULT_IMAGES;
  const containerRef = useRef<HTMLDivElement>(null);
  const trailCount = Math.max(20, resolvedImages.length);
  const trailsRef = useRef(
    Array.from(
      { length: trailCount },
      () => createRef<AnimatedImageRef>() as RefObject<AnimatedImageRef>,
    ),
  );

  const lastPosition = useRef({ x: 0, y: 0 });
  const cachedPosition = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);
  const zIndex = useRef(1);
  const activeTrailCountRef = useRef(0);

  const handleTrailActivity = useCallback((delta: number) => {
    activeTrailCountRef.current += delta;
  }, []);

  useMousePosition(containerRef, edgeToEdge ? undefined : ({ x, y }) => {
    if (activeTrailCountRef.current === 0) {
      zIndex.current = 1;
    }

    const distance = getDistance(x, y, lastPosition.current.x, lastPosition.current.y);

    if (distance > threshold) {
      imageIndex.current = (imageIndex.current + 1) % trailsRef.current.length;
      zIndex.current = maxTrailZIndex !== undefined
        ? Math.min(zIndex.current + 1, maxTrailZIndex)
        : zIndex.current + 1;
      lastPosition.current = { x, y };
      trailsRef.current[imageIndex.current].current?.show?.({
        x: cachedPosition.current.x || x,
        y: cachedPosition.current.y || y,
        zIndex: zIndex.current,
        newX: x,
        newY: y,
      });
    }
    cachedPosition.current = { x: lerp(cachedPosition.current.x || x, x, 0.1), y: lerp(cachedPosition.current.y || y, y, 0.1) };
  });

  const trailLayer = (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {trailsRef.current.map((ref, index) => (
        <AnimatedImage
          key={index}
          ref={ref}
          src={resolvedImages[index % resolvedImages.length]!}
          onActivityChange={handleTrailActivity}
        />
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {trailLayer}
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}

export { DEFAULT_IMAGES as TRAILING_IMAGE_DEFAULTS };
