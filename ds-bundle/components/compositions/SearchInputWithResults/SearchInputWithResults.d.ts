import * as React from 'react';

/**
 * SearchInputWithResults — from @devart/ui-react@1.0.0 (./src/components/SearchInput/SearchInputWithResults.stories.tsx).
 */
export interface SearchInputWithResultsProps<T extends SearchResultBase = SearchResultBase> {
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
  /** The matches, already filtered by the caller; listed while something is typed. */
  results: readonly T[];
  /** Shown when `results` is empty. Defaults to `No matches`. */
  emptyText?: React.ReactNode;
  /** Defaults to the result's `label`, else its `id`. */
  getResultLabel?: (result: T) => string;
  /** The row: one element that passes the props it receives (the option's role, id, ref and handlers) on to its DOM node. The */
  renderResult?: (result: T) => ReactElement;
  /** A result was picked; then its label goes to `onValueChange`. */
  onSelect?: (result: T) => void;
}

export declare const SearchInputWithResults: React.ComponentType<SearchInputWithResultsProps>;
