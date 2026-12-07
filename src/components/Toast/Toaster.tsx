"use client";
import * as React from "react";
import { cn } from "@nuka/utils/cn";
import { Portal } from "@nuka/utils/Portal";
import { toast, toastStore } from "@nuka/components/Toast/toastStore";
import type { ToastItem } from "@nuka/components/Toast/toastStore";
import { Toast } from "@nuka/components/Toast/Toast";

export type ToasterPosition =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

const positionClasses: Record<ToasterPosition, string> = {
  "top-right": "top-0 right-0 items-end",
  "top-left": "top-0 left-0 items-start",
  "top-center": "top-0 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-0 right-0 items-end",
  "bottom-left": "bottom-0 left-0 items-start",
  "bottom-center": "bottom-0 left-1/2 -translate-x-1/2 items-center",
};

const emptySnapshot: ToastItem[] = [];

export interface ToasterProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
  position?: ToasterPosition;
  className?: string;
}

function Toaster({ ref, position = "bottom-right", className }: ToasterProps) {
  const toasts = React.useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
    () => emptySnapshot,
  );

  const visibleToasts = toasts.filter((t) => t.visible);
  const alerts = visibleToasts.filter((t) => t.intent === "danger");
  const notices = visibleToasts.filter((t) => t.intent !== "danger");
  const regionClasses = "flex flex-col [align-items:inherit] gap-(--space-2)";

  // Both regions stay mounted while empty: screen readers announce text added
  // to an existing live region, not a live region inserted with its text.
  return (
    <Portal>
      <div
        ref={ref}
        data-slot="toaster"
        className={cn(
          "pointer-events-none fixed z-(--nuka-z-toast) flex flex-col p-(--space-4)",
          positionClasses[position],
          className,
        )}
      >
        <div
          role="alert"
          aria-label="Urgent notifications"
          className={cn(regionClasses, "not-empty:mb-(--space-2)")}
        >
          {alerts.map((t) => (
            <Toast key={t.id} toast={t} onDismiss={toast.dismiss} />
          ))}
        </div>
        <div role="status" aria-label="Notifications" className={regionClasses}>
          {notices.map((t) => (
            <Toast key={t.id} toast={t} onDismiss={toast.dismiss} />
          ))}
        </div>
      </div>
    </Portal>
  );
}

Toaster.displayName = "Toaster";

export { Toaster };
