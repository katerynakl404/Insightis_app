import * as React from 'react';

/**
 * SplitPane — from @devart/ui-react@1.0.0 (./src/components/SplitPane/SplitPane.stories.tsx).
 */
export interface SplitPaneProps {
  /** Pinned above the list's rows: its search. */
  head?: React.ReactNode;
  /** The rows. */
  list: React.ReactNode;
  /** Pinned below the list's rows: an Add. */
  foot?: React.ReactNode;
  /** The content pane — what the list's picked row shows. */
  children: React.ReactNode;
  listWidth?: string;
  /** What is sticky above the pane, as a CSS length. */
  stickyTop?: string;
  /** What is sticky below it — a save band. */
  stickyBottom?: string;
  /** The height of the scrolling window. */
  viewHeight?: string;
  /** Below this width the panes stack. */
  stackBelow?: number;
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
}

export declare const SplitPane: React.ComponentType<SplitPaneProps>;
