import { cva, type VariantProps } from "@nuka/utils/variants";

export const sliderWrapperVariants = cva(
  ["relative flex items-center w-full"],
  {
    variants: {
      size: {
        sm: "min-h-[24px]",
        md: "min-h-[24px]",
        lg: "min-h-[24px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

// The track is the visual bar inside sliderWrapperVariants; the wrapper
// (min-h-[24px]) plus the overlay input provide the touch target. The track
// itself is a thin decorative sub-element.
export const sliderTrackVariants = cva(
  ["relative w-full rounded-full", "bg-(--nuka-border-strong)"],
  {
    variants: {
      size: {
        // eslint-disable-next-line nuka/no-sub-touch-target-sizes
        sm: "h-1",
        // eslint-disable-next-line nuka/no-sub-touch-target-sizes
        md: "h-1.5",
        // eslint-disable-next-line nuka/no-sub-touch-target-sizes
        lg: "h-2",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const sliderFillVariants = cva(
  [
    "absolute left-0 top-0 h-full rounded-full",
    "transition-[width] duration-(--nuka-duration-instant)",
  ],
  {
    variants: {
      intent: {
        default: "bg-(--nuka-accent-bg)",
        danger: "bg-(--nuka-danger-base)",
        success: "bg-(--nuka-success-base)",
        warning: "bg-(--nuka-warning-base)",
      },
    },
    defaultVariants: {
      intent: "default",
    },
  },
);

export const sliderThumbVariants = cva(
  [
    "absolute top-1/2 -translate-y-1/2",
    "rounded-full",
    "border-2 border-(--nuka-bg-base)",
    "shadow-(--nuka-shadow-card)",
    "transition-[left] duration-(--nuka-duration-instant)",
    "pointer-events-none",
  ],
  {
    variants: {
      intent: {
        default: "bg-(--nuka-accent-bg)",
        danger: "bg-(--nuka-danger-base)",
        success: "bg-(--nuka-success-base)",
        warning: "bg-(--nuka-warning-base)",
      },
      // Thumb sits inside the wrapper (sliderWrapperVariants) which provides
      // the touch target together with the overlay <input> at inset-0.
      size: {
        sm: "w-6 h-6",
        // eslint-disable-next-line nuka/no-sub-touch-target-sizes
        md: "w-[18px] h-[18px]",
        // eslint-disable-next-line nuka/no-sub-touch-target-sizes
        lg: "w-[22px] h-[22px]",
      },
    },
    defaultVariants: {
      intent: "default",
      size: "md",
    },
  },
);

export const sliderValueVariants = cva(
  ["tabular-nums text-(--nuka-text-muted)", "ml-(--space-3)", "select-none"],
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type SliderVariantProps = VariantProps<typeof sliderFillVariants> &
  VariantProps<typeof sliderThumbVariants>;
