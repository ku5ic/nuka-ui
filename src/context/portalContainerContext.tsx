"use client";
import * as React from "react";

// The element Portal renders into. A modal's content provides itself, so an
// overlay opened inside it stays within its aria-modal subtree.
export const PortalContainerContext = React.createContext<HTMLElement | null>(
  null,
);

export function usePortalContainer(): HTMLElement | null {
  return React.use(PortalContainerContext);
}
