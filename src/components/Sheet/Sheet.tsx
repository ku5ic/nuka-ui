"use client";
import * as React from "react";
import { cn } from "@nuka/utils/cn";
import { composeRefs } from "@nuka/utils/Slot";
import { Portal } from "@nuka/utils/Portal";
import { PortalContainerContext } from "@nuka/context/portalContainerContext";
import { DismissButton } from "@nuka/utils/DismissButton";
import { useFocusTrap } from "@nuka/hooks/useFocusTrap";
import { useScrollLock } from "@nuka/hooks/useScrollLock";
import { createModalPrimitive } from "@nuka/utils/modalPrimitive";
import { useEscapeKey } from "@nuka/hooks/useEscapeKey";
import { useModalTitleWarning } from "@nuka/hooks/useModalTitleWarning";
import type {
  ModalRootProps,
  ModalTriggerProps,
  ModalTitleProps,
  ModalDescriptionProps,
  ModalCloseProps,
} from "@nuka/utils/modalPrimitive";
import {
  SheetContext,
  useSheetContext,
} from "@nuka/components/Sheet/Sheet.context";

export type SheetSide = "top" | "right" | "bottom" | "left";

const {
  Root: Sheet,
  Trigger: SheetTrigger,
  Title: SheetTitle,
  Description: SheetDescription,
  Close: SheetClose,
} = createModalPrimitive({
  displayNamePrefix: "Sheet",
  closeLabel: "Close sheet",
  Context: SheetContext,
  useContext: useSheetContext,
});

export type SheetProps = ModalRootProps;
export type SheetTriggerProps = ModalTriggerProps;
export type SheetTitleProps = ModalTitleProps;
export type SheetDescriptionProps = ModalDescriptionProps;
export type SheetCloseProps = ModalCloseProps;

const sideClasses: Record<SheetSide, string> = {
  right:
    "inset-y-0 right-0 h-full w-3/4 max-w-sm translate-x-full data-[state=open]:translate-none border-l",
  left: "inset-y-0 left-0 h-full w-3/4 max-w-sm -translate-x-full data-[state=open]:translate-none border-r",
  top: "inset-x-0 top-0 w-full -translate-y-full data-[state=open]:translate-none border-b",
  bottom:
    "inset-x-0 bottom-0 w-full translate-y-full data-[state=open]:translate-none border-t",
};

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
  side?: SheetSide;
  /** Accessible name of the built-in close button. */
  dismissLabel?: string;
}

function SheetContent({
  ref,
  side = "right",
  dismissLabel = "Close sheet",
  className,
  children,
  ...props
}: SheetContentProps) {
  const ctx = useSheetContext();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [panel, setPanel] = React.useState<HTMLDivElement | null>(null);
  const composedRef = composeRefs(ref, panelRef, setPanel);

  useFocusTrap(panelRef, ctx.open);
  useScrollLock(ctx.open);
  useModalTitleWarning("Sheet", ctx.titleId, ctx.open);
  useEscapeKey(() => ctx.onOpenChange(false), ctx.open);

  if (!ctx.open) return null;

  return (
    <Portal>
      <div
        className={cn(
          "fixed inset-0 z-(--nuka-z-modal)",
          "bg-(--nuka-bg-overlay)",
          "data-[state=open]:animate-[nuka-dialog-overlay-enter_150ms_ease-out]",
        )}
        data-slot="overlay"
        data-state="open"
        onClick={() => ctx.onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        ref={composedRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ctx.titleId}
        aria-describedby={ctx.hasDescription ? ctx.descriptionId : undefined}
        tabIndex={-1}
        data-slot="content"
        data-state="open"
        data-side={side}
        className={cn(
          "fixed z-(--nuka-z-modal)",
          "bg-(--nuka-bg-base) border-(--nuka-border-base) shadow-(--nuka-shadow-modal)",
          "p-(--space-6)",
          "transition-transform duration-(--nuka-duration-slow) ease-in-out",
          "motion-reduce:transition-none",
          // Programmatic focus via useFocusTrap; :focus-visible does not activate, so this is inert
          "focus-visible:outline-none",
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <DismissButton
          onClick={() => ctx.onOpenChange(false)}
          label={dismissLabel}
          className="absolute top-(--space-4) right-(--space-4) text-(--nuka-text-muted)"
        />
        <PortalContainerContext value={panel}>
          {children}
        </PortalContainerContext>
      </div>
    </Portal>
  );
}

SheetContent.displayName = "SheetContent";

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
};
