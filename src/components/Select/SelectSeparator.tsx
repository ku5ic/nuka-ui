"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";

export interface SelectSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function SelectSeparator({ ref, className, ...props }: SelectSeparatorProps) {
  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation="horizontal"
      className={cn("my-(--space-1) h-px bg-(--nuka-border-base)", className)}
      data-slot="separator"
      {...props}
    />
  );
}

SelectSeparator.displayName = "SelectSeparator";

export { SelectSeparator };
