"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { useSidebarContext } from "@nuka/components/Sidebar/Sidebar.context";

export interface SidebarInsetProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function SidebarInset({ ref, className, ...props }: SidebarInsetProps) {
  const { isMobile } = useSidebarContext();

  return (
    <div
      ref={ref}
      className={cn(
        "flex-1 overflow-auto",
        !isMobile &&
          "transition-[margin-left] duration-(--nuka-duration-base) ease-in-out",
        !isMobile && "motion-reduce:transition-none",
        className,
      )}
      data-slot="inset"
      {...props}
    />
  );
}

SidebarInset.displayName = "SidebarInset";

export { SidebarInset };
