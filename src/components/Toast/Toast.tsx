"use client";
import * as React from "react";
import { cn } from "@nuka/utils/cn";
import { DismissButton } from "@nuka/utils/DismissButton";
import { Button } from "@nuka/components/Button";
import { Text } from "@nuka/components/Text";
import type { ToastItem } from "@nuka/components/Toast/toastStore";
import { toastVariants } from "@nuka/components/Toast/Toast.variants";

export interface ToastProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
  toast: ToastItem;
  onDismiss: (id: string) => void;
  /** Called when the pointer or focus enters the toast; Toaster pauses its auto-dismiss. */
  onPause?: ((id: string) => void) | undefined;
  /** Called when both pointer and focus have left the toast. */
  onResume?: ((id: string) => void) | undefined;
}

function Toast({
  ref,
  toast: toastItem,
  onDismiss,
  onPause,
  onResume,
}: ToastProps) {
  const hoveredRef = React.useRef(false);
  const focusedRef = React.useRef(false);

  const syncTimer = () => {
    if (hoveredRef.current || focusedRef.current) onPause?.(toastItem.id);
    else onResume?.(toastItem.id);
  };

  const isDanger = toastItem.intent === "danger";

  return (
    <div
      ref={ref}
      role={isDanger ? "alert" : "status"}
      aria-live={isDanger ? undefined : "polite"}
      aria-atomic="true"
      onPointerEnter={() => {
        hoveredRef.current = true;
        syncTimer();
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
        syncTimer();
      }}
      onFocus={() => {
        focusedRef.current = true;
        syncTimer();
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        focusedRef.current = false;
        syncTimer();
      }}
      data-slot="toast"
      data-state={toastItem.dismissing ? "closed" : "open"}
      className={cn(toastVariants({ intent: toastItem.intent }))}
    >
      <Text
        as="div"
        size="sm"
        weight="medium"
        className="flex-1"
        data-slot="message"
      >
        {toastItem.message}
      </Text>
      {toastItem.action != null && (
        <Button
          variant="link"
          size="sm"
          className="shrink-0"
          data-slot="action"
          onClick={() => {
            toastItem.action?.onClick();
            onDismiss(toastItem.id);
          }}
        >
          {toastItem.action.label}
        </Button>
      )}
      <DismissButton
        data-slot="close"
        onClick={() => onDismiss(toastItem.id)}
        label="Dismiss notification"
        className="shrink-0"
      />
    </div>
  );
}

Toast.displayName = "Toast";

export { Toast, toastVariants };
