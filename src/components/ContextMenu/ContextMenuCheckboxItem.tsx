"use client";
import { MenuCheckboxItemWithNav } from "@nuka/components/Menu/MenuContentBase";
import type { MenuCheckboxItemWithNavProps } from "@nuka/components/Menu/MenuContentBase";

export type ContextMenuCheckboxItemProps = MenuCheckboxItemWithNavProps;

function ContextMenuCheckboxItem({
  ref,
  ...props
}: ContextMenuCheckboxItemProps) {
  return <MenuCheckboxItemWithNav ref={ref} {...props} />;
}

ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem";

export { ContextMenuCheckboxItem };
