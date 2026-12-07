"use client";

import * as React from "react";
import { cn } from "@nuka/utils/cn";
import { composeRefs } from "@nuka/utils/Slot";
import { useOverflow } from "@nuka/hooks/useOverflow";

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
  const mainRef = React.useRef<HTMLElement>(null);
  const scrolls = useOverflow(mainRef, "y");

  return (
    <main
      ref={composeRefs(ref, mainRef)}
      // Takes focus only while it scrolls, for keyboard scrolling (WCAG 2.1.1).
      {...(scrolls ? { tabIndex: 0 } : {})}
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
