import * as React from 'react';

/**
 * ListSkeleton — from @devart/ui-react@1.0.0 (./src/components/ListSkeleton/ListSkeleton.stories.tsx).
 */
export interface ListSkeletonProps {
  /** How many rows to stand in for. Default 5 — enough that the block reads as a list rather than as one stray row, and few e */
  rows?: number;
  /** How many columns. Taken from the table's own header when left out, as `TableCell spanAll` takes it, so the bars sit unde */
  columns?: number;
  className?: string;
}

export declare const ListSkeleton: React.ComponentType<ListSkeletonProps>;
