import * as React from 'react';

/**
 * SortableList — from @devart/ui-react@1.0.0 (./src/components/SortableList/SortableList.stories.tsx).
 */
export interface SortableListProps<Item> {
  items: readonly Item[];
  getKey?: (item: Item, index: number) => string | number;
  /** Move `items[from]` to index `to`. */
  onReorder: (from: number, to: number) => void;
  /** A row that neither moves nor lets a neighbour past it. */
  canMove?: (index: number) => boolean;
  /** One row. `handle` is the props for its drag handle — spread them onto a `SortHandle`. A row that cannot move is given `n */
  renderItem: (item: Item, index: number, handle: SortableHandleProps | null) => ReactNode;
  /** `ul` (with `li` rows), `ol`, or `div`. */
  as?: "div" | "ol" | "ul";
  className?: string;
  itemClassName?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

export declare const SortableList: React.ComponentType<SortableListProps>;
