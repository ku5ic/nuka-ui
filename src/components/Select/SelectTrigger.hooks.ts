"use client";
import * as React from "react";
import { getRovingIndex } from "@nuka/utils/rovingIndex";
import { scrollIntoViewSafe } from "@nuka/utils/scrollIntoViewSafe";
import { TYPEAHEAD_TIMEOUT } from "@nuka/components/Select/SelectTrigger.utils";
import type { useSelect } from "@nuka/components/Select/Select.context";

type SelectContextValue = ReturnType<typeof useSelect>;

// Keyboard highlight, open-and-highlight, and typeahead for SelectTrigger.
function useSelectNavigation(ctx: SelectContextValue) {
  const typeaheadBufferRef = React.useRef("");
  const typeaheadTimerRef = React.useRef<
    ReturnType<typeof setTimeout> | undefined
  >(undefined);

  const getEnabledOptions = React.useCallback((): string[] => {
    return ctx.getOptions().filter((v) => !ctx.isOptionDisabled(v));
  }, [ctx]);

  const highlightOption = React.useCallback(
    (optionValue: string | undefined) => {
      ctx.onHighlightChange(optionValue);
      if (optionValue !== undefined) {
        scrollIntoViewSafe(ctx.getOptionRef(optionValue));
      }
    },
    [ctx],
  );

  const selectHighlighted = React.useCallback(() => {
    if (ctx.highlightedValue !== undefined) {
      ctx.onValueChange(ctx.highlightedValue);
      ctx.onOpenChange(false);
    }
  }, [ctx]);

  const moveHighlight = React.useCallback(
    (direction: "next" | "prev" | "first" | "last") => {
      const options = getEnabledOptions();
      if (options.length === 0) return;

      const currentIndex =
        ctx.highlightedValue !== undefined
          ? options.indexOf(ctx.highlightedValue)
          : -1;

      const keyMap = {
        next: "ArrowDown",
        prev: "ArrowUp",
        first: "Home",
        last: "End",
      } as const;
      const nextIndex = getRovingIndex(
        keyMap[direction],
        currentIndex,
        options.length,
        "vertical",
      );
      if (nextIndex === undefined) return;

      const nextValue = options[nextIndex];
      if (nextValue !== undefined) {
        highlightOption(nextValue);
      }
    },
    [ctx.highlightedValue, getEnabledOptions, highlightOption],
  );

  const openAndHighlight = React.useCallback(
    (direction: "first" | "last" | "current") => {
      ctx.onOpenChange(true);
      const options = getEnabledOptions();
      if (options.length === 0) return;

      if (direction === "current" && ctx.value !== undefined) {
        const valueIndex = options.indexOf(ctx.value);
        if (valueIndex !== -1) {
          highlightOption(options[valueIndex]);
          return;
        }
      }

      if (direction === "last") {
        highlightOption(options[options.length - 1]);
      } else {
        highlightOption(options[0]);
      }
    },
    [ctx, getEnabledOptions, highlightOption],
  );

  const handleTypeahead = React.useCallback(
    (char: string) => {
      if (typeaheadTimerRef.current !== undefined) {
        clearTimeout(typeaheadTimerRef.current);
      }

      typeaheadBufferRef.current += char.toLowerCase();

      typeaheadTimerRef.current = setTimeout(() => {
        typeaheadBufferRef.current = "";
      }, TYPEAHEAD_TIMEOUT);

      const options = getEnabledOptions();
      const match = options.find((v) => {
        const label = ctx.getOptionLabel(v);
        return label?.toLowerCase().startsWith(typeaheadBufferRef.current);
      });

      if (match !== undefined) {
        if (!ctx.open) {
          ctx.onOpenChange(true);
        }
        highlightOption(match);
      }
    },
    [ctx, getEnabledOptions, highlightOption],
  );

  return {
    getEnabledOptions,
    highlightOption,
    selectHighlighted,
    moveHighlight,
    openAndHighlight,
    handleTypeahead,
  };
}

export { useSelectNavigation };
