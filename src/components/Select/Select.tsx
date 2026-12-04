"use client";
import * as React from "react";
import { useControllableState } from "@nuka/hooks/useControllableState";
import { useOptionRegistry } from "@nuka/hooks/useOptionRegistry";
import { composeRefs } from "@nuka/utils/Slot";
import { useDismiss, useInteractions, size } from "@floating-ui/react";
import { useFloatingPopover } from "@nuka/hooks/useFloatingPopover";
import { SelectContext } from "@nuka/components/Select/Select.context";
import type { SelectContextValue } from "@nuka/components/Select/Select.context";

export interface SelectProps {
  ref?: React.Ref<HTMLDivElement> | undefined;
  children: React.ReactNode;
  value?: string | undefined;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  name?: string;
}

function Select({
  ref,
  children,
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  name,
}: SelectProps) {
  const [currentValue, handleValueChange] = useControllableState(
    controlledValue,
    defaultValue,
    onValueChange,
  );
  const [currentOpen, setOpen] = useControllableState(
    controlledOpen,
    defaultOpen,
    onOpenChange,
  );
  const [highlightedValue, setHighlightedValue] = React.useState<
    string | undefined
  >(undefined);

  const registry = useOptionRegistry();
  const rootRef = React.useRef<HTMLDivElement>(null);

  const generatedId = React.useId();
  const listboxId = `${generatedId}-listbox`;

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      setOpen(nextOpen);
      if (!nextOpen) {
        setHighlightedValue(undefined);
      }
    },
    [setOpen],
  );

  // The listbox renders in a Portal, so an overflow or stacking context on an
  // ancestor can't clip it; it matches the trigger's width.
  const { refs, floatingStyles, context } = useFloatingPopover({
    open: currentOpen,
    onOpenChange: handleOpenChange,
    placement: "bottom-start",
    offset: 4,
    middleware: [
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${String(rects.reference.width)}px`,
          });
        },
      }),
    ],
  });
  const dismiss = useDismiss(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss]);

  const contextValue: SelectContextValue = React.useMemo(() => {
    return {
      open: currentOpen,
      value: currentValue,
      highlightedValue,
      disabled,
      listboxId,
      onOpenChange: handleOpenChange,
      onValueChange: handleValueChange,
      onHighlightChange: setHighlightedValue,
      registerOption: registry.registerOption,
      unregisterOption: registry.unregisterOption,
      getOptions: registry.getOptions,
      getOptionLabel: registry.getOptionLabel,
      getOptionRef: registry.getOptionRef,
      isOptionDisabled: registry.isOptionDisabled,
      registerDisabledOption: registry.registerDisabledOption,
      refs,
      floatingStyles,
      getReferenceProps,
      getFloatingProps,
    };
  }, [
    currentOpen,
    currentValue,
    highlightedValue,
    disabled,
    listboxId,
    handleOpenChange,
    handleValueChange,
    registry,
    refs,
    floatingStyles,
    getReferenceProps,
    getFloatingProps,
  ]);

  return (
    <SelectContext value={contextValue}>
      <div
        ref={composeRefs(ref, rootRef)}
        data-slot="root"
        className="relative inline-block w-full"
      >
        {children}
        {name !== undefined && (
          <input type="hidden" name={name} value={currentValue ?? ""} />
        )}
      </div>
    </SelectContext>
  );
}

Select.displayName = "Select";

export { Select };
