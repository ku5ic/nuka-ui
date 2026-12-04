"use client";
import * as React from "react";
import {
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  offset,
  flip,
  shift,
  autoUpdate,
  safePolygon,
} from "@floating-ui/react";
import { useControllableState } from "@nuka/hooks/useControllableState";
import { TooltipContext } from "@nuka/components/Tooltip/Tooltip.context";
import type { TooltipContextValue } from "@nuka/components/Tooltip/Tooltip.context";

const CLOSE_DELAY_MS = 100;

export interface TooltipProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  delay?: number;
  side?: "top" | "right" | "bottom" | "left";
}

function Tooltip({
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  delay = 600,
  side = "top",
}: TooltipProps) {
  const [currentOpen, handleOpenChange] = useControllableState(
    controlledOpen,
    defaultOpen,
    onOpenChange,
  );

  const { refs, floatingStyles, context } = useFloating({
    open: currentOpen,
    onOpenChange: handleOpenChange,
    placement: side,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  // WCAG 1.4.13: the pointer can move onto the content without it closing.
  const hover = useHover(context, {
    delay: { open: delay, close: CLOSE_DELAY_MS },
    handleClose: safePolygon(),
  });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "tooltip" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
    role,
  ]);

  const contextValue: TooltipContextValue = React.useMemo(
    () => ({
      open: currentOpen,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    }),
    [currentOpen, refs, floatingStyles, getReferenceProps, getFloatingProps],
  );

  return <TooltipContext value={contextValue}>{children}</TooltipContext>;
}

Tooltip.displayName = "Tooltip";

export { Tooltip };
