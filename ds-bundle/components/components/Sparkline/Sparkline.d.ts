import * as React from 'react';

/**
 * Sparkline — from @devart/ui-react@1.0.0 (./src/components/Sparkline/Sparkline.stories.tsx).
 */
export interface SparklineProps {
  /** The values, oldest first. Fewer than two draw nothing. */
  points: readonly number[];
  width?: number;
  height?: number;
  /** `brand` — the line in the brand ink. `current` — the line quiet, the latest point the brand. `muted` — a value that is n */
  variant?: "brand" | "muted" | "current";
  /** Wash the space under the line at 10% of its ink. */
  area?: boolean;
  /** The accessible name. Without it the line is decoration (`aria-hidden`) — the number beside it already says the value. */
  label?: string;
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Sparkline: React.ComponentType<SparklineProps>;
