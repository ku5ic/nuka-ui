"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";

export interface SidebarMenuProps extends React.HTMLAttributes<HTMLUListElement> {
  ref?: React.Ref<HTMLUListElement> | undefined;
}

function SidebarMenu({ ref, className, ...props }: SidebarMenuProps) {
  return (
    <ul
      ref={ref}
      className={cn("flex flex-col gap-(--space-0-5) list-none", className)}
      data-slot="menu"
      {...props}
    />
  );
}

SidebarMenu.displayName = "SidebarMenu";

export { SidebarMenu };
