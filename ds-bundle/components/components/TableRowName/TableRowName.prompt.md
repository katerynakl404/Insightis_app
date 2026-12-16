TableRowName from @devart/ui-react. Use via `window.DevartUI.TableRowName` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `TableRowName.html`): Default, With Link, With Second, With Aside.

## Props

```ts
interface TableRowNameProps {
  /** The name of the thing the row is about. */
  name: string;
  /** Where the name leads. Without it the name is plain text. */
  href?: string;
  /** The line under the name. */
  second?: React.ReactNode;
  /** What stands beside the name — a mark, a tag. */
  children?: React.ReactNode;
  className?: string;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** A real anchor over the whole cell. */

// With Link
export const WithLink: Story = { args: { href: '#main-crm' } };

/** The line under the name tells two rows with one name apart. */

// With Second
export const WithSecond: Story = {
  args: { name: 'deals', second: 'from Deal · 12,480 rows' },
};

/** A tag beside the name keeps its width; the name truncates first. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### WithLink

```jsx
/* With Link */ compose(S, "WithLink")
```

### WithSecond

```jsx
/* With Second */ compose(S, "WithSecond")
```

### WithAside

```jsx
/* With Aside */ compose(S, "WithAside")
```
