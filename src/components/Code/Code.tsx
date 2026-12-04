"use client";

import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import {
  codeVariants,
  type CodeVariantProps,
} from "@nuka/components/Code/Code.variants";

export interface CodeProps
  extends React.HTMLAttributes<HTMLElement>, CodeVariantProps {
  ref?: React.Ref<HTMLElement> | undefined;
}

function Code({
  ref,
  className,
  family,
  variant,
  intent,
  size,
  ...props
}: CodeProps) {
  return (
    <code
      ref={ref}
      className={cn(codeVariants({ family, variant, intent, size }), className)}
      {...props}
    />
  );
}

Code.displayName = "Code";

export { Code, codeVariants };
