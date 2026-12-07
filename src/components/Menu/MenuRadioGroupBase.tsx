"use client";

import * as React from "react";
import { MenuRadioGroupContext } from "@nuka/components/Menu/Menu.context";

export interface MenuRadioGroupBaseProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
  value: string;
  onValueChange?: (value: string) => void;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

function MenuRadioGroupBase({
  ref,
  value,
  onValueChange,
  children,
  ...props
}: MenuRadioGroupBaseProps) {
  const ctxValue = React.useMemo(
    () => ({ value, onValueChange }),
    [value, onValueChange],
  );

  return (
    <MenuRadioGroupContext value={ctxValue}>
      <div ref={ref} role="group" data-slot="group" {...props}>
        {children}
      </div>
    </MenuRadioGroupContext>
  );
}

MenuRadioGroupBase.displayName = "MenuRadioGroupBase";

export { MenuRadioGroupBase };
