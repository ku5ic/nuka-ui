import type * as React from "react";
import { getActiveElement } from "@nuka/utils/getActiveElement";
import { getRovingIndex } from "@nuka/utils/rovingIndex";

const TRIGGER_SELECTOR = "button[data-accordion-trigger]";

function handleKeyboardNavigation(
  e: React.KeyboardEvent<HTMLDivElement>,
  rootRef: React.RefObject<HTMLDivElement | null>,
) {
  const triggers = rootRef.current?.querySelectorAll(TRIGGER_SELECTOR);
  if (!triggers || triggers.length === 0) return;

  const active = getActiveElement();
  const items = Array.from(triggers) as HTMLButtonElement[];
  const currentIndex = items.indexOf(active as HTMLButtonElement);
  if (currentIndex === -1) return;

  const nextIndex = getRovingIndex(
    e.key,
    currentIndex,
    items.length,
    "vertical",
  );
  if (nextIndex === undefined) return;

  e.preventDefault();
  items[nextIndex]?.focus();
}

export { handleKeyboardNavigation };
