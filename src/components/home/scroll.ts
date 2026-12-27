import { useEffect, type RefObject } from "react";

/** Reports 0 to 1 while a tall section slides past its pinned stage. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onMove: (progress: number) => void) {
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const update = () => {
      const box = section.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      onMove(travel > 0 ? Math.min(1, Math.max(0, -box.top / travel)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // onMove only touches refs, so the first one stays valid
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

export const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Other sections pre-fill the letter at the bottom of the page. */
export type LetterFill = Partial<Record<"business" | "pain" | "want", string>>;
export const LETTER_EVENT = "letter:fill";
export const fillLetter = (detail: LetterFill) => window.dispatchEvent(new CustomEvent(LETTER_EVENT, { detail }));
