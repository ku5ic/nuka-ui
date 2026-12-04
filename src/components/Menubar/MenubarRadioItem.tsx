"use client";
import { MenuRadioItemWithNav } from "@nuka/components/Menu";
import type { MenuRadioItemWithNavProps } from "@nuka/components/Menu";

export type MenubarRadioItemProps = MenuRadioItemWithNavProps;

function MenubarRadioItem({ ref, ...props }: MenubarRadioItemProps) {
  return <MenuRadioItemWithNav ref={ref} {...props} />;
}

MenubarRadioItem.displayName = "MenubarRadioItem";

export { MenubarRadioItem };
