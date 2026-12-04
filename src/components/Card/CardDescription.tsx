"use client";

import type * as React from "react";
import { Text } from "@nuka/components/Text";
import type { TextVariantProps } from "@nuka/components/Text/Text.variants";

export interface CardDescriptionProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "color"
> {
  ref?: React.Ref<HTMLElement> | undefined;
  weight?: TextVariantProps["weight"];
}

function CardDescription({
  ref,
  className,
  weight,
  ...props
}: CardDescriptionProps) {
  return (
    <Text
      ref={ref}
      as="p"
      color="muted"
      size="sm"
      className={className}
      data-slot="description"
      {...(weight !== undefined ? { weight } : {})}
      {...props}
    />
  );
}

CardDescription.displayName = "CardDescription";

export { CardDescription };
