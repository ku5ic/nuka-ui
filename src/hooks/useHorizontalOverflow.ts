"use client";
import * as React from "react";

// Whether the element scrolls sideways. Observes the element and its first
// child, so both a narrower viewport and wider content re-measure it.
function useHorizontalOverflow(
  ref: React.RefObject<HTMLElement | null>,
): boolean {
  const [overflowing, setOverflowing] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (el == null) return undefined;

    const measure = () => setOverflowing(el.scrollWidth > el.clientWidth);
    measure();

    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [ref]);

  return overflowing;
}

export { useHorizontalOverflow };
