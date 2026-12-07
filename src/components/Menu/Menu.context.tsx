"use client";
import * as React from "react";

export interface MenuItemContextValue {
  getItemProps: (index: number) => {
    tabIndex: number;
    ref: (el: HTMLElement | null) => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
  };
  indexRef: React.RefObject<number>;
  close: () => void;
  onArrowLeft?: (() => void) | undefined;
  onArrowRight?: (() => void) | undefined;
}

const MenuItemContext = React.createContext<MenuItemContextValue | undefined>(
  undefined,
);

function useMenuItemContext(): MenuItemContextValue {
  const ctx = React.use(MenuItemContext);
  if (ctx === undefined) {
    throw new Error("Menu item must be used within a MenuContent component");
  }
  return ctx;
}

export interface MenuRadioGroupContextValue {
  value: string;
  onValueChange?: ((value: string) => void) | undefined;
}

const MenuRadioGroupContext = React.createContext<
  MenuRadioGroupContextValue | undefined
>(undefined);

function useMenuRadioGroup() {
  const ctx = React.use(MenuRadioGroupContext);
  if (ctx === undefined) {
    throw new Error("useMenuRadioGroup must be used within a MenuRadioGroup");
  }
  return ctx;
}

export {
  MenuItemContext,
  useMenuItemContext,
  MenuRadioGroupContext,
  useMenuRadioGroup,
};
