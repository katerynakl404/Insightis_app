import * as React from 'react';

/**
 * CopyButton — from @devart/ui-react@1.0.0 (./src/components/CopyButton/CopyButton.stories.tsx).
 */
export interface CopyButtonProps {
  /** What goes on the clipboard. A function is read at the press, for a value known only then — the text a message has render */
  value: string | (() => string);
  /** The tooltip, and the name where `aria-label` says nothing better. */
  copyLabel?: string;
  copiedLabel?: string;
  /** What is being copied, for a screen reader: "Copy the API key". Defaults to `copyLabel`, and gives way to `copiedLabel` w */
  "aria-label"?: string;
  style?: CSSProperties;
  ref?: React.Ref;
  className?: string;
  id?: string;
  variant?: "primary" | "secondary" | "transparent" | "tertiary" | "destructiveTertiary" | "destructive" | "primaryTertiary" | "outline" | "destructiveOutline";
  size?: "sm" | "md" | "lg" | "xl" | "xs" | "3xs" | "2xs";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "rounded" | "full";
  /** Replaces the icon with a spinner and blocks pointer interaction while keeping the variant fill. Sets `aria-busy`; does n */
  isLoading?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
}

export declare const CopyButton: React.ComponentType<CopyButtonProps>;
