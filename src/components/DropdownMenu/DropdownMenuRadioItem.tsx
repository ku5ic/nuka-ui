"use client";
import { MenuRadioItemWithNav } from "@nuka/components/Menu";
import type { MenuRadioItemWithNavProps } from "@nuka/components/Menu";

export type DropdownMenuRadioItemProps = MenuRadioItemWithNavProps;

function DropdownMenuRadioItem({ ref, ...props }: DropdownMenuRadioItemProps) {
  return <MenuRadioItemWithNav ref={ref} {...props} />;
}

DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

export { DropdownMenuRadioItem };
