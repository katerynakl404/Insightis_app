import * as React from 'react';

/**
 * StepperIndicator — from @devart/ui-react@1.0.0 (./src/components/Stepper/StepperIndicator.stories.tsx).
 */
export interface StepperIndicatorProps {
  steps: StepperIndicatorStep[];
  /** Index of the active step (0-based). */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Which steps can be jumped to. `completed` (the default) is the create-flow rule: going back to correct a port is normal, */
  navigable?: "none" | "completed" | "all";
  onStepSelect?: (index: number) => void;
  size?: "sm" | "md";
  /** Names the rail for assistive tech. */
  "aria-label"?: string;
  className?: string;
}

export declare const StepperIndicator: React.ComponentType<StepperIndicatorProps>;
