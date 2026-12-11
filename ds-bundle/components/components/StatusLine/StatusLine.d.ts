import * as React from 'react';

/**
 * StatusLine — from @devart/ui-react@1.0.0 (./src/components/StatusLine/StatusLine.stories.tsx).
 */
export interface StatusLineProps {
  /** The tone — `StatusMark`'s three. A name outside them falls back to the note rather than rendering no glyph at all. */
  variant?: "error" | "warning" | "neutral";
  children: React.ReactNode;
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

export declare const StatusLine: React.ComponentType<StatusLineProps>;
