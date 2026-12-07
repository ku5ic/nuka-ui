"use client";
import { MenuRadioItemWithNav } from "@nuka/components/Menu";
import type { MenuRadioItemWithNavProps } from "@nuka/components/Menu";

export type ContextMenuRadioItemProps = MenuRadioItemWithNavProps;

function ContextMenuRadioItem({ ref, ...props }: ContextMenuRadioItemProps) {
  return <MenuRadioItemWithNav ref={ref} {...props} />;
}

ContextMenuRadioItem.displayName = "ContextMenuRadioItem";

export { ContextMenuRadioItem };
