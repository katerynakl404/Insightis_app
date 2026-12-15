import * as React from 'react';

/**
 * SearchInput — from @devart/ui-react@1.0.0 (./changes/components/SearchInput.stories.tsx).
 */
export interface SearchInputProps {
  value?: string;
  clearLabel?: string;
  size?: "sm" | "md" | "lg" | "xl" | "xs";
  variant?: "outline";
  className?: string;
  ref?: React.Ref;
  autoFocus?: boolean;
  "aria-label"?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  /** Enter in the field, with its value; not when Enter picks a result. */
  onSubmit?: (value: string) => void;
  /** What is being searched, as the plural noun the user would say: `connections`, `metrics`, `people in this workspace`. One */
  noun?: string;
  /** Written from `noun` when one is given; this wins when both are. */
  placeholder?: string;
}

export declare const SearchInput: React.ComponentType<SearchInputProps>;
