import * as React from 'react';

/**
 * DeltaBadge — from @devart/ui-react@1.0.0 (./src/components/DeltaBadge/DeltaBadge.stories.tsx).
 */
export interface DeltaBadgeProps {
  /** The signed change — `4.2`, `-1.3`, `0`. */
  value: number;
  /** Which direction is good for this value: `up` for revenue, `down` for a rate of refunds or churn. */
  goodWhen?: "up" | "down";
  /** Formats the magnitude — the sign is added by the badge. */
  format?: (magnitude: number) => string;
  /** The value is not current: no verdict colour, whatever the direction. */
  muted?: boolean;
  /** Follows the number in the same label — "vs Nov". */
  children?: React.ReactNode;
  flat?: boolean;
  style?: CSSProperties;
  className?: string;
  id?: string;
  /** Text shown on hover and on keyboard focus. A badge is a STATUS, never a control: it carries no action, and a tooltip is  */
  tooltip?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "rounded" | "full";
  tooltipSide?: "top" | "right" | "bottom" | "left";
  rightSlot?: React.ReactNode;
  removeLabel?: string;
}

export declare const DeltaBadge: React.ComponentType<DeltaBadgeProps>;
