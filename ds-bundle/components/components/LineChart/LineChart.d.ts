import * as React from 'react';

/**
 * LineChart — from @devart/ui-react@1.0.0 (./src/components/LineChart/LineChart.stories.tsx).
 */
export interface LineChartProps {
  /** The points, oldest first. Fewer than two draw nothing. */
  data: readonly LineChartPoint[];
  /** What the line is — "Revenue". The start of the plot's accessible name. */
  label: string;
  /** Formats a value for the tooltip and the accessible name. */
  format?: (value: number) => string;
  /** The indices to label on the axis. Defaults to five, evenly spaced. */
  ticks?: readonly number[];
  /** `muted` — a value that is not current: the line, wash and dot in the inactive ink. */
  variant?: "brand" | "muted";
  /** Height of the plot in px, the axis not counted. */
  height?: number;
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
}

export declare const LineChart: React.ComponentType<LineChartProps>;
