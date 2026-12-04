"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { Portal } from "@nuka/utils/Portal";
import { composeRefs } from "@nuka/utils/Slot";
import { useTooltipContext } from "@nuka/components/Tooltip/Tooltip.context";

export interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function TooltipContent({ ref, className, ...props }: TooltipContentProps) {
  const ctx = useTooltipContext();

  if (!ctx.open) return null;

  const floatingProps = ctx.getFloatingProps(props);

  return (
    <Portal>
      <div
        ref={composeRefs(ref, (node) => ctx.refs.setFloating(node))}
        role="tooltip"
        style={ctx.floatingStyles}
        data-slot="content"
        // Safe: Floating UI getFloatingProps() returns Record<string, unknown>;
        // values are standard DOM attributes and event handlers.
        {...floatingProps}
        className={cn(
          "z-(--nuka-z-dropdown) max-w-xs rounded-(--radius-md) px-(--space-2) py-(--space-1)",
          "text-xs bg-(--nuka-bg-emphasis) text-(--nuka-text-inverse)",
          "shadow-(--nuka-shadow-overlay)",
          className,
        )}
      />
    </Portal>
  );
}

TooltipContent.displayName = "TooltipContent";

export { TooltipContent };
