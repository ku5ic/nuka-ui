"use client";

import type * as React from "react";
import { Slot } from "@nuka/utils/Slot";
import { cn } from "@nuka/utils/cn";
import { Stack } from "@nuka/components/Stack";

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
  asChild?: boolean;
}

function CardFooter({
  ref,
  className,
  asChild = false,
  ...props
}: CardFooterProps) {
  if (asChild) {
    return (
      <Slot
        ref={ref}
        className={cn("p-(--space-6) pt-0", className)}
        data-slot="footer"
        {...props}
      />
    );
  }

  return (
    <Stack
      ref={ref}
      className={cn("p-(--space-6) pt-0", className)}
      direction="row"
      gap="sm"
      justify="end"
      data-slot="footer"
      {...props}
    />
  );
}

CardFooter.displayName = "CardFooter";

export { CardFooter };
