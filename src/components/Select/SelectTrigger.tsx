"use client";
// Exceeds 200 lines: one trigger whose ARIA, FormField wiring and key handling
// all read the Select context; navigation is in SelectTrigger.hooks.ts.
import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { composeRefs } from "@nuka/utils/Slot";
import { ChevronIcon } from "@nuka/components/Select/SelectTrigger.utils";
import { useSelectNavigation } from "@nuka/components/Select/SelectTrigger.hooks";
import { useSelect } from "@nuka/components/Select/Select.context";
import { useFormField } from "@nuka/context/formFieldContext";
import { useFormFieldProps } from "@nuka/hooks/useFormFieldProps";
import {
  selectTriggerVariants,
  type SelectTriggerVariantProps,
} from "@nuka/components/Select/SelectTrigger.variants";

export interface SelectTriggerProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    SelectTriggerVariantProps {
  ref?: React.Ref<HTMLButtonElement> | undefined;
  placeholder?: string;
}

function SelectTrigger({
  ref,
  className,
  placeholder,
  intent,
  size,
  disabled: disabledProp,
  ...props
}: SelectTriggerProps) {
  const ctx = useSelect();
  const formCtx = useFormField();

  const field = useFormFieldProps({
    id: props.id,
    "aria-invalid": props["aria-invalid"],
    "aria-describedby": props["aria-describedby"],
    "aria-required": props["aria-required"],
  });

  const resolvedDisabled = disabledProp ?? ctx.disabled;

  const ariaLabelledBy =
    props["aria-labelledby"] ?? (formCtx.labelId || undefined);

  const displayLabel =
    ctx.value !== undefined ? ctx.getOptionLabel(ctx.value) : undefined;

  // Fallback aria-label when no aria-labelledby provides a name.
  // role="combobox" has nameFrom:author, so text content alone won't work.
  const ariaLabel =
    props["aria-label"] ??
    (ariaLabelledBy === undefined
      ? (displayLabel ?? placeholder ?? "Select")
      : undefined);

  const {
    getEnabledOptions,
    highlightOption,
    selectHighlighted,
    moveHighlight,
    openAndHighlight,
    handleTypeahead,
  } = useSelectNavigation(ctx);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    props.onKeyDown?.(e);
    if (e.defaultPrevented) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!ctx.open) {
          openAndHighlight("first");
        } else {
          moveHighlight("next");
        }
        break;

      case "ArrowUp":
        e.preventDefault();
        if (!ctx.open) {
          openAndHighlight("last");
        } else {
          moveHighlight("prev");
        }
        break;

      case "Home":
        if (ctx.open) {
          e.preventDefault();
          moveHighlight("first");
        }
        break;

      case "End":
        if (ctx.open) {
          e.preventDefault();
          moveHighlight("last");
        }
        break;

      case "Enter":
        e.preventDefault();
        if (!ctx.open) {
          openAndHighlight("current");
        } else {
          selectHighlighted();
        }
        break;

      case " ":
        e.preventDefault();
        if (!ctx.open) {
          openAndHighlight("current");
        } else {
          selectHighlighted();
        }
        break;

      case "Escape":
        if (ctx.open) {
          e.preventDefault();
          ctx.onOpenChange(false);
        }
        break;

      case "Tab":
        if (ctx.open) {
          ctx.onOpenChange(false);
          // Do not preventDefault: allow Tab to move focus naturally
        }
        break;

      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          handleTypeahead(e.key);
        }
        break;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    props.onClick?.(e);
    if (e.defaultPrevented) return;
    ctx.onOpenChange(!ctx.open);
    if (!ctx.open) {
      // Opening: highlight current value or first option
      const options = getEnabledOptions();
      if (ctx.value !== undefined && options.includes(ctx.value)) {
        highlightOption(ctx.value);
      }
    }
  };

  // aria-activedescendant must be undefined (not empty string) when no highlight
  const ariaActiveDescendant =
    ctx.open && ctx.highlightedValue !== undefined
      ? `${ctx.listboxId}-option-${ctx.highlightedValue}`
      : undefined;

  return (
    <button
      {...props}
      {...ctx.getReferenceProps({
        onClick: handleClick,
        onKeyDown: handleKeyDown,
      })}
      ref={composeRefs(ref, (node) => ctx.refs.setReference(node))}
      type="button"
      id={field.resolvedId}
      data-slot="trigger"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={ctx.open}
      aria-controls={ctx.listboxId}
      aria-activedescendant={ariaActiveDescendant}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-invalid={field.ariaInvalid}
      aria-describedby={field.ariaDescribedBy}
      aria-required={field.ariaRequired}
      disabled={resolvedDisabled}
      className={cn(selectTriggerVariants({ intent, size }), className)}
    >
      <span
        className={cn(
          "truncate",
          displayLabel === undefined && "text-(--nuka-text-muted)",
        )}
      >
        {displayLabel ?? placeholder}
      </span>
      <ChevronIcon open={ctx.open} />
    </button>
  );
}

SelectTrigger.displayName = "SelectTrigger";

export { SelectTrigger, selectTriggerVariants };
