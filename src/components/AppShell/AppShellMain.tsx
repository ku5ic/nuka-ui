"use client";

import type * as React from "react";
import { cn } from "@nuka/utils/cn";

export interface AppShellMainProps extends React.HTMLAttributes<HTMLElement> {
  ref?: React.Ref<HTMLElement> | undefined;
  padded?: boolean;
}

function AppShellMain({
  ref,
  padded = true,
  className,
  ...props
}: AppShellMainProps) {
  return (
    <main
      ref={ref}
      // Scrolls on its own, so it takes focus for keyboard scrolling (WCAG 2.1.1).
      tabIndex={0}
      className={cn(
        "flex-1 overflow-y-auto",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--nuka-border-focus)",
        padded && "p-(--space-6) lg:p-(--space-8)",
        className,
      )}
      data-slot="main"
      {...props}
    />
  );
}

AppShellMain.displayName = "AppShellMain";

export { AppShellMain };
