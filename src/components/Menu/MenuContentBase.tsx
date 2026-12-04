"use client";

import * as React from "react";
import { composeRefs } from "@nuka/utils/Slot";
import { MenuItemBase } from "@nuka/components/Menu/MenuItemBase";
import type { MenuItemBaseProps } from "@nuka/components/Menu/MenuItemBase";
import { MenuCheckboxItemBase } from "@nuka/components/Menu/MenuCheckboxItemBase";
import type { MenuCheckboxItemBaseProps } from "@nuka/components/Menu/MenuCheckboxItemBase";
import { MenuRadioItemBase } from "@nuka/components/Menu/MenuRadioItemBase";
import type { MenuRadioItemBaseProps } from "@nuka/components/Menu/MenuRadioItemBase";
import { useMenuItemContext } from "@nuka/components/Menu/Menu.context";
import type { MenuItemContextValue } from "@nuka/components/Menu/Menu.context";

export function useAutoFocusFirstItem(
  open: boolean,
  focusItem: (index: number) => void,
  itemsRef: React.RefObject<(HTMLElement | null)[]>,
  itemIndexRef: React.RefObject<number>,
): void {
  React.useEffect(() => {
    if (open) {
      itemIndexRef.current = 0;
      const frame = requestAnimationFrame(() => {
        const items = itemsRef.current;
        for (let i = 0; i < items.length; i++) {
          if (items[i]) {
            focusItem(i);
            break;
          }
        }
      });
      return () => cancelAnimationFrame(frame);
    }
    itemsRef.current = [];
    return undefined;
  }, [open, focusItem, itemsRef, itemIndexRef]);
}

function createMenuItemKeyHandler(
  itemCtx: MenuItemContextValue,
  navProps: ReturnType<MenuItemContextValue["getItemProps"]>,
  onKeyDown: ((e: React.KeyboardEvent<HTMLDivElement>) => void) | undefined,
) {
  return (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" && itemCtx.onArrowLeft) {
      e.preventDefault();
      itemCtx.onArrowLeft();
      return;
    }
    if (e.key === "ArrowRight" && itemCtx.onArrowRight) {
      e.preventDefault();
      itemCtx.onArrowRight();
      return;
    }
    navProps.onKeyDown(e);
    onKeyDown?.(e);
  };
}

export interface MenuItemWithNavProps extends Omit<
  MenuItemBaseProps,
  "onClose"
> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function MenuItemWithNav({ ref, onKeyDown, ...props }: MenuItemWithNavProps) {
  const itemCtx = useMenuItemContext();
  const index = itemCtx.indexRef.current++;
  const navProps = itemCtx.getItemProps(index);
  const composedRef = composeRefs(ref, navProps.ref);

  return (
    <MenuItemBase
      ref={composedRef}
      tabIndex={navProps.tabIndex}
      onKeyDown={createMenuItemKeyHandler(itemCtx, navProps, onKeyDown)}
      onClose={itemCtx.close}
      {...props}
    />
  );
}

MenuItemWithNav.displayName = "MenuItemWithNav";

export interface MenuCheckboxItemWithNavProps extends Omit<
  MenuCheckboxItemBaseProps,
  "onClose"
> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function MenuCheckboxItemWithNav({
  ref,
  onKeyDown,
  ...props
}: MenuCheckboxItemWithNavProps) {
  const itemCtx = useMenuItemContext();
  const index = itemCtx.indexRef.current++;
  const navProps = itemCtx.getItemProps(index);
  const composedRef = composeRefs(ref, navProps.ref);

  return (
    <MenuCheckboxItemBase
      ref={composedRef}
      tabIndex={navProps.tabIndex}
      onKeyDown={createMenuItemKeyHandler(itemCtx, navProps, onKeyDown)}
      onClose={itemCtx.close}
      {...props}
    />
  );
}

MenuCheckboxItemWithNav.displayName = "MenuCheckboxItemWithNav";

export interface MenuRadioItemWithNavProps extends Omit<
  MenuRadioItemBaseProps,
  "onClose"
> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function MenuRadioItemWithNav({
  ref,
  onKeyDown,
  ...props
}: MenuRadioItemWithNavProps) {
  const itemCtx = useMenuItemContext();
  const index = itemCtx.indexRef.current++;
  const navProps = itemCtx.getItemProps(index);
  const composedRef = composeRefs(ref, navProps.ref);

  return (
    <MenuRadioItemBase
      ref={composedRef}
      tabIndex={navProps.tabIndex}
      onKeyDown={createMenuItemKeyHandler(itemCtx, navProps, onKeyDown)}
      onClose={itemCtx.close}
      {...props}
    />
  );
}

MenuRadioItemWithNav.displayName = "MenuRadioItemWithNav";

export { MenuItemWithNav, MenuCheckboxItemWithNav, MenuRadioItemWithNav };
