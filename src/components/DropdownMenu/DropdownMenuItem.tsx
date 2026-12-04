"use client";
import { MenuItemWithNav } from "@nuka/components/Menu";
import type { MenuItemWithNavProps } from "@nuka/components/Menu";

export type DropdownMenuItemProps = MenuItemWithNavProps;

function DropdownMenuItem({ ref, ...props }: DropdownMenuItemProps) {
  return <MenuItemWithNav ref={ref} {...props} />;
}

DropdownMenuItem.displayName = "DropdownMenuItem";

export { DropdownMenuItem };
