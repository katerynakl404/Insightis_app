import * as React from 'react';

/**
 * SearchInput — from @devart/ui-react@1.0.0 (./changes/components/SearchInput.stories.tsx).
 */
export interface SearchInputProps {
  placeholder: string;
  value?: string;
  clearLabel?: string;
  size?: "sm" | "md" | "lg" | "xl" | "xs";
  variant?: "outline";
  className?: string;
  ref?: React.Ref;
  "aria-label"?: string;
  autoFocus?: boolean;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
}

export declare const SearchInput: React.ComponentType<SearchInputProps>;
