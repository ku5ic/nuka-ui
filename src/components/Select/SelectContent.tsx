"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { composeRefs } from "@nuka/utils/Slot";
import { Portal } from "@nuka/utils/Portal";
import { useSelect } from "@nuka/components/Select/Select.context";

export interface SelectContentProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
  className?: string;
  children: React.ReactNode;
}

// Stays mounted while closed: options register themselves on mount, and the
// trigger's typeahead reads their labels before the list opens.
function SelectContent({ ref, className, children }: SelectContentProps) {
  const ctx = useSelect();

  return (
    <Portal>
      <div
        {...ctx.getFloatingProps()}
        ref={composeRefs(ref, (node) => ctx.refs.setFloating(node))}
        id={ctx.listboxId}
        data-slot="content"
        role="listbox"
        hidden={!ctx.open}
        style={ctx.floatingStyles}
        className={cn(
          "z-(--nuka-z-dropdown)",
          "bg-(--nuka-bg-base)",
          "border border-(--nuka-border-base)",
          "rounded-(--radius-md)",
          "shadow-(--nuka-shadow-overlay)",
          "py-(--space-1)",
          "max-h-60 overflow-y-auto",
          className,
        )}
      >
        {children}
      </div>
    </Portal>
  );
}

SelectContent.displayName = "SelectContent";

export { SelectContent };
