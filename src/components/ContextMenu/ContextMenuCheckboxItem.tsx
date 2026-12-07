"use client";
import { MenuCheckboxItemWithNav } from "@nuka/components/Menu";
import type { MenuCheckboxItemWithNavProps } from "@nuka/components/Menu";

export type ContextMenuCheckboxItemProps = MenuCheckboxItemWithNavProps;

function ContextMenuCheckboxItem({
  ref,
  ...props
}: ContextMenuCheckboxItemProps) {
  return <MenuCheckboxItemWithNav ref={ref} {...props} />;
}

ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem";

export { ContextMenuCheckboxItem };
