// SOURCE: Aceternity UI
// COMPONENT: Expandable Card
// ORIGIN: https://github.com/aceternity/ui
// LICENSE: MIT
// STATUS: raw harvest — recovered from GitHub (previously blocked by paywall)
"use client";
import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const useOutsideClick = (
  ref: React.RefObject<HTMLDivElement>,
  callback: Function
) => {
  useEffect(() => {
    const listener = (event: any) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      callback(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, callback]);
};

export function ExpandableCard({
  cards,
}: {
  cards: {
    title: string;
    description: string;
    src: string;
    ctaText?: string;
    ctaLink?: string;
    content?: React.ReactNode;
  }[];
}) {
  const [active, setActive] = React.useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active !== null ? (
          <div className="fixed inset-0  grid place-items-center z-[100]">
            <motion.div
              ref={ref}
              layoutId={`card-${active}`}
              className="w-full max-w-[500px]  h-full md:h-fit md:max-h-[90%]  flex flex-col bg-white dark:bg-neutral-900 sm:rounded-3xl overflow-hidden"
            >
              <motion.div
                layoutId={`image-${active}`}
                className="w-full h-80 sm:h-48 sm:rounded-t-3xl  overflow-hidden"
              >
                <img
                  src={cards[active].src}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
              <div>
                <div className="flex justify-between items-start p-4">
                  <div>
                    <motion.h3
                      layoutId={`title-${active}`}
                      className="text-neutral-700 dark:text-neutral-200 text-base font-medium"
                    >
                      {cards[active].title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active}`}
                      className="text-neutral-400 text-sm"
                    >
                      {cards[active].description}
                    </motion.p>
                  </div>
                  <motion.button
                    layoutId={`close-${active}`}
                    onClick={() => setActive(null)}
                    className="rounded-full bg-white dark:bg-neutral-800 p-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-neutral-700 dark:text-neutral-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </motion.button>
                </div>
                <div className="px-4 pb-4">
                  {cards[active].content && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-neutral-600 dark:text-neutral-300 text-sm"
                    >
                      {cards[active].content}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      <div className="max-w-5xl mx-auto w-full gap-4">
        {cards.map((card, index) => (
          <motion.button
            key={card.title}
            layoutId={`card-${index}`}
            onClick={() => setActive(index)}
            className="p-4 flex flex-col items-start justify-start bg-gray-100 dark:bg-neutral-900 rounded-3xl"
          >
            <div className="flex gap-4 items-center text-left">
              <motion.div
                layoutId={`image-${index}`}
                className="w-24 h-24 rounded-lg overflow-hidden"
              >
                <img
                  src={card.src}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
              <div>
                <motion.h3
                  layoutId={`title-${index}`}
                  className="text-neutral-700 dark:text-neutral-200 font-medium text-left"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${index}`}
                  className="text-neutral-400 text-sm text-left"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </>
  );
}

import { useId } from "react";
