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
  DialogContext,
  useDialogContext,
} from "@nuka/components/Dialog/Dialog.context";

const {
  Root: Dialog,
  Trigger: DialogTrigger,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
} = createModalPrimitive({
  displayNamePrefix: "Dialog",
  closeLabel: "Close dialog",
  Context: DialogContext,
  useContext: useDialogContext,
});

export type DialogProps = ModalRootProps;
export type DialogTriggerProps = ModalTriggerProps;
export type DialogTitleProps = ModalTitleProps;
export type DialogDescriptionProps = ModalDescriptionProps;
export type DialogCloseProps = ModalCloseProps;

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
  /** Accessible name of the built-in close button. */
  dismissLabel?: string;
}

function DialogContent({
  ref,
  dismissLabel = "Close dialog",
  className,
  children,
  ...props
}: DialogContentProps) {
  const ctx = useDialogContext();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [panel, setPanel] = React.useState<HTMLDivElement | null>(null);
  const composedRef = composeRefs(ref, panelRef, setPanel);

  useFocusTrap(panelRef, ctx.open);
  useScrollLock(ctx.open);
  useModalTitleWarning("Dialog", ctx.titleId, ctx.open);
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
        className={cn(
          "fixed z-(--nuka-z-modal)",
          // Centred by margin, not a transform: a transform would clip the
          // fixed overlays (Select, Popover) that portal into the panel.
          "inset-0 m-auto h-fit",
          "w-full max-w-lg",
          "rounded-(--radius-xl) border border-(--nuka-border-base)",
          "bg-(--nuka-bg-base) shadow-(--nuka-shadow-modal)",
          "p-(--space-6)",
          "data-[state=open]:animate-[nuka-dialog-enter_150ms_ease-out]",
          // Programmatic focus via useFocusTrap; :focus-visible does not activate, so this is inert
          "focus-visible:outline-none",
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

DialogContent.displayName = "DialogContent";

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
};
