"use client";
import {
  useFloating,
  offset as offsetMiddleware,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import { usePortalContainer } from "@nuka/context/portalContainerContext";
import type {
  Middleware,
  Placement,
  Strategy,
  UseFloatingReturn,
} from "@floating-ui/react";

export interface UseFloatingPopoverOptions {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  placement: Placement;
  offset: number;
  strategy?: Strategy;
  /** Runs after offset, flip and shift, e.g. Combobox's size() to match the trigger width. */
  middleware?: Middleware[];
}

// The positioning every nuka-ui overlay shares: offset, flip, shift with an
// 8px viewport padding, and autoUpdate while open. Select keeps its listbox
// mounted when closed, so gating on mount alone would track it forever.
function useFloatingPopover({
  open,
  onOpenChange,
  placement,
  offset,
  strategy,
  middleware = [],
}: UseFloatingPopoverOptions): UseFloatingReturn {
  // Inside a modal the overlay portals into its panel; fixed positioning keeps
  // a scrolling panel from clipping it.
  const inModal = usePortalContainer() != null;
  const resolvedStrategy = strategy ?? (inModal ? "fixed" : undefined);
  return useFloating({
    open,
    onOpenChange,
    placement,
    ...(resolvedStrategy ? { strategy: resolvedStrategy } : {}),
    middleware: [
      offsetMiddleware(offset),
      flip(),
      shift({ padding: 8 }),
      ...middleware,
    ],
    ...(open ? { whileElementsMounted: autoUpdate } : {}),
  });
}

export { useFloatingPopover };
