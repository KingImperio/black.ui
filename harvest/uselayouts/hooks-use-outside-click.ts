// SOURCE: uselayouts
// COMPONENT: use-outside-click hook
// ORIGIN: https://github.com/iurvish/uselayouts/blob/main/hooks/use-outside-click.ts
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { useEffect, type RefObject } from "react";

export function useOutsideClick(
  ref: RefObject<HTMLElement | null>,
  callback: (event: MouseEvent | TouchEvent) => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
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
}
