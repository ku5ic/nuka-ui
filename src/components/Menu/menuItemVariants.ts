import { cva } from "@nuka/utils/variants";
import type { VariantProps } from "@nuka/utils/variants";

const menuItemVariants = cva(
  [
    "flex w-full items-center gap-(--space-2)",
    "rounded-(--radius-sm) px-(--space-2) py-(--space-1-5)",
    "text-sm cursor-default select-none outline-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--nuka-border-focus)",
    "transition-colors",
  ],
  {
    variants: {
      intent: {
        default: "",
        danger: "",
      },
    },
    compoundVariants: [
      {
        intent: "default",
        className: [
          "text-(--nuka-text-base)",
          "hover:bg-(--nuka-bg-muted)",
          "focus:bg-(--nuka-bg-muted)",
        ],
      },
      {
        intent: "danger",
        className: [
          "text-(--nuka-danger-text)",
          "hover:bg-(--nuka-danger-bg)",
          "focus:bg-(--nuka-danger-bg)",
        ],
      },
    ],
    defaultVariants: {
      intent: "default",
    },
  },
);

type MenuItemVariantProps = VariantProps<typeof menuItemVariants>;

const menuCheckboxItemVariants = cva([
  "flex w-full items-center gap-(--space-2)",
  "rounded-(--radius-sm) px-(--space-2) py-(--space-1-5)",
  "text-sm cursor-default select-none outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--nuka-border-focus)",
  "transition-colors",
  "text-(--nuka-text-base)",
  "focus:bg-(--nuka-bg-muted)",
]);

const menuRadioItemVariants = cva([
  "flex w-full items-center gap-(--space-2)",
  "rounded-(--radius-sm) px-(--space-2) py-(--space-1-5)",
  "text-sm cursor-default select-none outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--nuka-border-focus)",
  "transition-colors",
  "text-(--nuka-text-base)",
  "focus:bg-(--nuka-bg-muted)",
]);

const menuSeparatorVariants = cva([
  "h-px my-(--space-1) mx-(--space-2)",
  "bg-(--nuka-border-base)",
]);

const menuLabelVariants = cva([
  "px-(--space-2) py-(--space-1-5)",
  "text-xs font-[number:var(--font-weight-semibold)]",
  "text-(--nuka-text-muted)",
  "select-none",
]);

const menuContentVariants = cva([
  "z-(--nuka-z-dropdown) min-w-48 overflow-hidden",
  "rounded-(--radius-md) border border-(--nuka-border-base)",
  "bg-(--nuka-bg-base) shadow-(--nuka-shadow-overlay)",
  "p-(--space-1)",
  "focus:outline-none",
]);

export {
  menuItemVariants,
  menuCheckboxItemVariants,
  menuRadioItemVariants,
  menuSeparatorVariants,
  menuLabelVariants,
  menuContentVariants,
};
export type { MenuItemVariantProps };
