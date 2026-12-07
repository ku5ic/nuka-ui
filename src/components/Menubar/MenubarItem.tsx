"use client";
import { MenuItemWithNav } from "@nuka/components/Menu";
import type { MenuItemWithNavProps } from "@nuka/components/Menu";

export type MenubarItemProps = MenuItemWithNavProps;

function MenubarItem({ ref, ...props }: MenubarItemProps) {
  return <MenuItemWithNav ref={ref} {...props} />;
}

MenubarItem.displayName = "MenubarItem";

export { MenubarItem };
