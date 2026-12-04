"use client";

import type * as React from "react";
import { Heading } from "@nuka/components/Heading";
import type { HeadingElement } from "@nuka/components/Heading";
import type { HeadingVariantProps } from "@nuka/components/Heading/Heading.variants";

export interface CardTitleProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "color"
> {
  ref?: React.Ref<HTMLElement> | undefined;
  as?: HeadingElement;
  weight?: HeadingVariantProps["weight"];
}

function CardTitle({
  ref,
  as = "h3",
  className,
  weight,
  ...props
}: CardTitleProps) {
  return (
    <Heading
      ref={ref}
      as={as}
      size="xl"
      className={className}
      data-slot="title"
      {...(weight !== undefined ? { weight } : {})}
      {...props}
    />
  );
}

CardTitle.displayName = "CardTitle";

export { CardTitle };
