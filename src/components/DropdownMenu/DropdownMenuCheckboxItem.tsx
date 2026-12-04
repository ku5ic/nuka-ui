"use client";
import { MenuCheckboxItemWithNav } from "@nuka/components/Menu";
import type { MenuCheckboxItemWithNavProps } from "@nuka/components/Menu";

export type DropdownMenuCheckboxItemProps = MenuCheckboxItemWithNavProps;

function DropdownMenuCheckboxItem({
  ref,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return <MenuCheckboxItemWithNav ref={ref} {...props} />;
}

DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export { DropdownMenuCheckboxItem };
