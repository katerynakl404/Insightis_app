import * as React from 'react';

/**
 * CountDisclosure — from @devart/ui-react@1.0.0 (./src/components/CountDisclosure/CountDisclosure.stories.tsx).
 */
export interface CountDisclosureProps {
  /** What is shown: "2 workspaces". */
  label: React.ReactNode;
  /** The name read out — say what opens, not only the number ("Show the 2 workspaces of Production DB"). */
  spoken?: string;
  style?: CSSProperties;
  ref?: React.Ref;
  className?: string;
  id?: string;
  /** Shown on hover and focus; `true` shows the `aria-label`. A disabled button with a tooltip is rendered `aria-disabled`, s */
  tooltip?: React.ReactNode;
  asChild?: boolean;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "rounded" | "full";
  fullWidth?: boolean;
  square?: boolean;
  flush?: boolean | "end";
  /** Shows a spinner and blocks pointer interaction while keeping the variant fill (the label is retained). Sets `aria-busy`; */
  isLoading?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export declare const CountDisclosure: React.ComponentType<CountDisclosureProps>;
