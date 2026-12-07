"use client";

import type * as React from "react";
import { Slot } from "@nuka/utils/Slot";
import { cn } from "@nuka/utils/cn";
import { Stack } from "@nuka/components/Stack";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
  asChild?: boolean;
}

function CardHeader({
  ref,
  className,
  asChild = false,
  ...props
}: CardHeaderProps) {
  if (asChild) {
    return (
      <Slot
        ref={ref}
        className={cn("p-(--space-6) pb-0", className)}
        data-slot="header"
        {...props}
      />
    );
  }

  return (
    <Stack
      ref={ref}
      className={cn("p-(--space-6) pb-0", className)}
      direction="column"
      gap="xs"
      data-slot="header"
      {...props}
    />
  );
}

CardHeader.displayName = "CardHeader";

export { CardHeader };
