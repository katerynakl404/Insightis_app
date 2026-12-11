FilterMenu from @devart/ui-react. Use via `window.DevartUI.FilterMenu` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `FilterMenu.html`): Default, Chosen, Tree, Tree Open, Interactive, Searchable, Searchable Tree, Multiple, Multiple Searchable.

## Props

```ts
interface FilterMenuProps {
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
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** Something chosen: the pill names it, and ✕ before the chevron clears it. */

// Chosen
export const Chosen: Story = { args: { value: 'custom' } };

/** A hierarchy: each source with its mark, its connections under it, every label on one line. */

// Tree
export const Tree: Story = { args: { label: 'Provider', options: PROVIDERS } };
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Chosen

```jsx
/* Chosen */ compose(S, "Chosen")
```

### Tree

```jsx
/* Tree */ compose(S, "Tree")
```

### TreeOpen

```jsx
/* Tree Open */ compose(S, "TreeOpen")
```

### Interactive

```jsx
/* Interactive */ compose(S, "Interactive")
```

### Searchable

```jsx
/* Searchable */ compose(S, "Searchable")
```

### SearchableTree

```jsx
/* Searchable Tree */ compose(S, "SearchableTree")
```

### Multiple

```jsx
/* Multiple */ compose(S, "Multiple")
```

### MultipleSearchable

```jsx
/* Multiple Searchable */ compose(S, "MultipleSearchable")
```
