"use client";
import { MenuItemWithNav } from "@nuka/components/Menu";
import type { MenuItemWithNavProps } from "@nuka/components/Menu";

export type ContextMenuItemProps = MenuItemWithNavProps;

function ContextMenuItem({ ref, ...props }: ContextMenuItemProps) {
  return <MenuItemWithNav ref={ref} {...props} />;
}

ContextMenuItem.displayName = "ContextMenuItem";

export { ContextMenuItem };
