"use client";

import type * as React from "react";
import { Slot } from "@nuka/utils/Slot";
import { cn } from "@nuka/utils/cn";
import {
  cardVariants,
  type CardVariantProps,
} from "@nuka/components/Card/Card.variants";

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>, CardVariantProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
  asChild?: boolean;
}

function Card({
  ref,
  className,
  variant,
  asChild = false,
  ...props
}: CardProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={ref}
      className={cn(cardVariants({ variant }), className)}
      data-slot="root"
      {...props}
    />
  );
}

Card.displayName = "Card";

export { Card };
