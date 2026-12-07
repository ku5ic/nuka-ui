"use client";
import { MenuCheckboxItemWithNav } from "@nuka/components/Menu";
import type { MenuCheckboxItemWithNavProps } from "@nuka/components/Menu";

export type MenubarCheckboxItemProps = MenuCheckboxItemWithNavProps;

function MenubarCheckboxItem({ ref, ...props }: MenubarCheckboxItemProps) {
  return <MenuCheckboxItemWithNav ref={ref} {...props} />;
}

MenubarCheckboxItem.displayName = "MenubarCheckboxItem";

export { MenubarCheckboxItem };
