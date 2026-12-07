"use client";
import * as React from "react";
import {
  useClick,
  useDismiss,
  useRole,
  useInteractions,
} from "@floating-ui/react";
import { useFloatingPopover } from "@nuka/hooks/useFloatingPopover";
import {
  useMenubarContext,
  MenubarMenuContext,
} from "@nuka/components/Menubar/Menubar.context";
import type { MenubarMenuContextValue } from "@nuka/components/Menubar/Menubar.context";

export interface MenubarMenuProps {
  value: string;
  children: React.ReactNode;
}

function MenubarMenu({ value, children }: MenubarMenuProps) {
  const bar = useMenubarContext();

  React.useEffect(() => {
    bar.registerMenu(value);
  }, [bar, value]);

  const open = bar.openValue === value;

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (next) {
        bar.openMenu(value);
      } else {
        bar.closeMenu();
      }
    },
    [bar, value],
  );

  const { refs, floatingStyles, context } = useFloatingPopover({
    open,
    onOpenChange: handleOpenChange,
    placement: "bottom-start",
    offset: 4,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "menu" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  const menuContextValue: MenubarMenuContextValue = React.useMemo(
    () => ({
      value,
      open,
      onOpenChange: handleOpenChange,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    }),
    [
      value,
      open,
      handleOpenChange,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    ],
  );

  return (
    <MenubarMenuContext value={menuContextValue}>{children}</MenubarMenuContext>
  );
}

MenubarMenu.displayName = "MenubarMenu";

export { MenubarMenu };
