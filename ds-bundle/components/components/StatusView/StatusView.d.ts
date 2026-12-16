import * as React from 'react';

/**
 * StatusView — from @devart/ui-react@1.0.0 (./changes/components/StatusView.stories.tsx).
 */
export interface StatusViewProps {
  /** Which failure this is. Sets the glyph and the accent — `GlyphIllustration` at the rung that goes with `size`, and the to */
  kind?: "notFound" | "auth" | "server" | "network" | "unknown";
  tone?: "info" | "error" | "success" | "neutral" | "transparent" | "muted";
  icon?: React.ReactNode;
  iconSize?: "base" | "sm" | "md" | "lg" | "xl" | "xs";
  /** Defaults to true, and to false under `kind` — a kind brings a drawing, which is its own artwork and not a glyph that nee */
  withIconHalo?: boolean;
  title: string;
  titleSize?: "base" | "sm" | "md" | "lg" | "xl" | "xs";
  contentWidth?: "sm" | "md";
  description?: React.ReactNode;
  actions?: React.ReactNode;
  actionsOrientation?: "inline" | "stacked";
  /** Below `sm` a pair of inline actions stacks, each at the row's full width; one action keeps its own. Opted into, as on `M */
  actionsFill?: boolean;
  retryLabel?: string;
  retryButton?: ButtonProps;
  ref?: React.Ref;
  onRetry?: () => void;
  style?: CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "xs";
  surface?: "page" | "standalone" | "embedded";
}

export declare const StatusView: React.ComponentType<StatusViewProps>;
