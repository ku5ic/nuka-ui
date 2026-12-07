"use client";

import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { menuSeparatorVariants } from "@nuka/components/Menu/menuItemVariants";

interface MenuSeparatorBaseProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function MenuSeparatorBase({
  ref,
  className,
  ...props
}: MenuSeparatorBaseProps) {
  return (
    <div
      ref={ref}
      role="separator"
      className={cn(menuSeparatorVariants(), className)}
      data-slot="separator"
      {...props}
    />
  );
}

MenuSeparatorBase.displayName = "MenuSeparatorBase";

export { MenuSeparatorBase };
