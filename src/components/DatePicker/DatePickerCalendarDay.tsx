"use client";
import type * as React from "react";
import { cn } from "@nuka/utils/cn";
import { useDatePickerContext } from "@nuka/components/DatePicker/DatePicker.context";
import {
  isSameDay,
  isDateDisabled,
} from "@nuka/components/DatePicker/DatePicker.utils";

interface DatePickerCalendarDayProps {
  date: Date;
  today: Date;
  label: string;
  focusedDayRef: React.Ref<HTMLButtonElement>;
  onSelect: (date: Date) => void;
}

// One day of the calendar grid; DatePickerCalendar is its only user.
function DatePickerCalendarDay({
  date,
  today,
  label,
  focusedDayRef,
  onSelect,
}: DatePickerCalendarDayProps) {
  const ctx = useDatePickerContext();
  const disabled = isDateDisabled(date, ctx.min, ctx.max);
  const isSelected =
    ctx.selectedDate !== undefined && isSameDay(date, ctx.selectedDate);
  const isFocused = isSameDay(date, ctx.focusedDate);
  const isToday = isSameDay(date, today);

  return (
    <div role="gridcell" aria-selected={isSelected} data-slot="day-cell">
      <button
        ref={isFocused ? focusedDayRef : undefined}
        type="button"
        tabIndex={isFocused ? 0 : -1}
        aria-label={label}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => onSelect(date)}
        data-slot="day-button"
        className={cn(
          "flex items-center justify-center size-9 rounded-(--radius-md) text-sm",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--nuka-border-focus)",
          "cursor-pointer",
          isSelected && "bg-(--nuka-accent-bg) text-(--nuka-accent-fg)",
          !isSelected && !disabled && "hover:bg-(--nuka-bg-muted)",
          isToday && !isSelected && "ring-1 ring-(--nuka-border-strong)",
          disabled && "opacity-50 cursor-default",
        )}
      >
        {date.getDate()}
      </button>
    </div>
  );
}

DatePickerCalendarDay.displayName = "DatePickerCalendarDay";

export { DatePickerCalendarDay };
