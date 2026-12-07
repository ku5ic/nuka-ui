"use client";
import * as React from "react";
import {
  useClick,
  useDismiss,
  useRole,
  useInteractions,
} from "@floating-ui/react";
import { useFloatingPopover } from "@nuka/hooks/useFloatingPopover";
import { useControllableState } from "@nuka/hooks/useControllableState";
import { DropdownMenuContext } from "@nuka/components/DropdownMenu/DropdownMenu.context";
import type { DropdownMenuContextValue } from "@nuka/components/DropdownMenu/DropdownMenu.context";

export interface DropdownMenuProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function DropdownMenu({
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
}: DropdownMenuProps) {
  const [currentOpen, handleOpenChange] = useControllableState(
    controlledOpen,
    defaultOpen,
    onOpenChange,
  );

  const { refs, floatingStyles, context } = useFloatingPopover({
    open: currentOpen,
    onOpenChange: handleOpenChange,
    placement: "bottom-start",
    offset: 4,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "menu" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  const contextValue: DropdownMenuContextValue = React.useMemo(
    () => ({
      open: currentOpen,
      onOpenChange: handleOpenChange,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    }),
    [
      currentOpen,
      handleOpenChange,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    ],
  );

  return (
    <DropdownMenuContext value={contextValue}>{children}</DropdownMenuContext>
  );
}

DropdownMenu.displayName = "DropdownMenu";

export { DropdownMenu };
