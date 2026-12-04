"use client";
import type * as React from "react";
import { MenuRadioGroupBase } from "@nuka/components/Menu";
import type { MenuRadioGroupBaseProps } from "@nuka/components/Menu";

export interface DropdownMenuRadioGroupProps extends MenuRadioGroupBaseProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

function DropdownMenuRadioGroup({
  ref,
  ...props
}: DropdownMenuRadioGroupProps) {
  return <MenuRadioGroupBase ref={ref} {...props} />;
}

DropdownMenuRadioGroup.displayName = "DropdownMenuRadioGroup";

export { DropdownMenuRadioGroup };
