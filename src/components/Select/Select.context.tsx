"use client";
import * as React from "react";
import type { useFloating } from "@floating-ui/react";

export interface SelectContextValue {
  open: boolean;
  value: string | undefined;
  highlightedValue: string | undefined;
  disabled: boolean;
  listboxId: string;
  onOpenChange: (open: boolean) => void;
  onValueChange: (value: string) => void;
  onHighlightChange: (value: string | undefined) => void;
  registerOption: (
    value: string,
    label: string,
    ref: HTMLElement | null,
  ) => void;
  unregisterOption: (value: string) => void;
  getOptions: () => string[];
  getOptionLabel: (value: string) => string | undefined;
  getOptionRef: (value: string) => HTMLElement | null | undefined;
  isOptionDisabled: (value: string) => boolean;
  registerDisabledOption: (value: string, disabled: boolean) => void;
  refs: ReturnType<typeof useFloating>["refs"];
  floatingStyles: React.CSSProperties;
  getReferenceProps: (
    userProps?: React.HTMLProps<Element>,
  ) => Record<string, unknown>;
  getFloatingProps: (
    userProps?: React.HTMLProps<HTMLElement>,
  ) => Record<string, unknown>;
}

const SelectContext = React.createContext<SelectContextValue | undefined>(
  undefined,
);

export function useSelect(): SelectContextValue {
  const context = React.use(SelectContext);
  if (context === undefined) {
    throw new Error("useSelect must be used within a <Select> component");
  }
  return context;
}

export { SelectContext };
