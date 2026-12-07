"use client";
import * as React from "react";

// Whether the element scrolls along the axis. Observes the element and its
// first child, so both a smaller viewport and more content re-measure it.
function useOverflow(
  ref: React.RefObject<HTMLElement | null>,
  axis: "x" | "y",
): boolean {
  const [overflowing, setOverflowing] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (el == null) return undefined;

    const measure = () =>
      setOverflowing(
        axis === "x"
          ? el.scrollWidth > el.clientWidth
          : el.scrollHeight > el.clientHeight,
      );
    measure();

    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [ref, axis]);

  return overflowing;
}

export { useOverflow };
