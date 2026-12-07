"use client";
import type * as React from "react";
import { Slot, composeRefs } from "@nuka/utils/Slot";
import { useTooltipContext } from "@nuka/components/Tooltip/Tooltip.context";

export interface TooltipTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: React.Ref<HTMLButtonElement> | undefined;
  asChild?: boolean;
}

function TooltipTrigger({
  ref,
  asChild = false,
  children,
  ...props
}: TooltipTriggerProps) {
  const ctx = useTooltipContext();
  const composedRef = composeRefs(ref, (node) => ctx.refs.setReference(node));

  const Comp = asChild ? Slot : "button";

  const triggerProps = ctx.getReferenceProps(props);

  return (
    <Comp
      ref={composedRef}
      type={asChild ? undefined : "button"}
      data-slot="trigger"
      // Safe: Floating UI getReferenceProps() returns Record<string, unknown>;
      // values are standard DOM event handlers.
      {...triggerProps}
    >
      {children}
    </Comp>
  );
}

TooltipTrigger.displayName = "TooltipTrigger";

export { TooltipTrigger };
