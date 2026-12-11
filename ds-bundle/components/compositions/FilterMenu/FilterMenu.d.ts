import * as React from 'react';

/**
 * FilterMenu — from @devart/ui-react@1.0.0 (./src/components/FilterMenu/FilterMenu.stories.tsx).
 */
export interface FilterMenuProps {
  /** What the filter is about — the pill reads "Label: Value". */
  label: string;
  options: FilterMenuOption[];
  /** The value that means "no filter". While another is chosen, the pill carries a ✕ that puts this one back. */
  defaultValue?: string;
  clearLabel?: string;
  defaultOpen?: boolean;
  /** A search field at the top of the menu, for a long list. It narrows the options by label as you type; the "no filter" opt */
  searchable?: boolean;
  searchPlaceholder?: string;
  align?: "start" | "end";
  className?: string;
  multiple?: boolean;
  value?: string;
  values?: string[];
  onValueChange?: (value: string) => void;
  onValuesChange?: (values: string[]) => void;
}

export declare const FilterMenu: React.ComponentType<FilterMenuProps>;
