import { useEffect, useRef } from "react";

export const STILL = "(prefers-reduced-motion: reduce)";

export const between = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));

/** Starts and ends gently. */
export const ease = (x: number) => x * x * (3 - 2 * x);

export const piece = (track: HTMLElement, name: string) => track.querySelector<HTMLElement>(`[data-part="${name}"]`)!;

/**
 * A scene that stays on the screen while its tall track scrolls by.
 * `prepare` measures the scene and returns what draws it. `go` runs from 0, when the scene settles, to 1, when it lets go.
 * `enter` runs before that, from 0 when its top edge shows at the bottom of the screen, to 1 when it settles.
 * With motion off nothing runs, and the stylesheet shows the scene finished.
 */
export function useStage<T extends HTMLElement>(prepare: (track: T) => (go: number, enter: number) => void) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const track = ref.current!;
    if (matchMedia(STILL).matches) return;
    let draw = prepare(track);
    let request = 0;

    const frame = () => {
      request = 0;
      const { top, height } = track.getBoundingClientRect();
      draw(between(-top, 0, height - innerHeight), between(top, innerHeight, 0));
    };
    const queue = () => {
      request ||= requestAnimationFrame(frame);
    };
    const measure = () => {
      draw = prepare(track);
      queue();
    };
    frame();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", measure);
    // The letters change size when their font arrives.
    document.fonts.ready.then(() => ref.current && measure());
    return () => {
      cancelAnimationFrame(request);
      removeEventListener("scroll", queue);
      removeEventListener("resize", measure);
    };
  }, [prepare]);

  return ref;
}
