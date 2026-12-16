import * as React from 'react';

/**
 * TableRowName — from @devart/ui-react@1.0.0 (./src/components/TableRowName/TableRowName.stories.tsx).
 */
export interface TableRowNameProps {
  /** The name of the thing the row is about. */
  name: string;
  /** Where the name leads. Without it the name is plain text. */
  href?: string;
  /** The line under the name. */
  second?: React.ReactNode;
  /** What stands beside the name — a mark, a tag. */
  children?: React.ReactNode;
  className?: string;
}

export declare const TableRowName: React.ComponentType<TableRowNameProps>;
