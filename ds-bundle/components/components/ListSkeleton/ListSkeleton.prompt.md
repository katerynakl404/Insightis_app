ListSkeleton from @devart/ui-react. Use via `window.DevartUI.ListSkeleton` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `ListSkeleton.html`): Default, Three Rows, Columns Named Outright.

## Props

```ts
interface ListSkeletonProps {
  /** How many rows to stand in for. Default 5 — enough that the block reads as a list rather than as one stray row, and few e */
  rows?: number;
  /** How many columns. Taken from the table's own header when left out, as `TableCell spanAll` takes it, so the bars sit unde */
  columns?: number;
  className?: string;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** A shorter block, for a card that holds three rows rather than a page. */

// Three Rows
export const ThreeRows: Story = {
  args: { rows: 3 },
};

/**
 * The column count comes from the table's own header, so nothing counts it by
 * hand. `columns` is for a skeleton standing outside the table it imitates.
 */

// Columns Named Outright
export const ColumnsNamedOutright: Story = {
  args: { rows: 4, columns: 2 },
};
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### ThreeRows

```jsx
/* Three Rows */ compose(S, "ThreeRows")
```

### ColumnsNamedOutright

```jsx
/* Columns Named Outright */ compose(S, "ColumnsNamedOutright")
```
