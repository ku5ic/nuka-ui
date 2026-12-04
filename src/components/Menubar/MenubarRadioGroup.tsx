"use client";
import type * as React from "react";
import { MenuRadioGroupBase } from "@nuka/components/Menu";
import type { MenuRadioGroupBaseProps } from "@nuka/components/Menu";

export interface MenubarRadioGroupProps extends MenuRadioGroupBaseProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function MenubarRadioGroup({ ref, ...props }: MenubarRadioGroupProps) {
  return <MenuRadioGroupBase ref={ref} {...props} />;
}

MenubarRadioGroup.displayName = "MenubarRadioGroup";

export { MenubarRadioGroup };
