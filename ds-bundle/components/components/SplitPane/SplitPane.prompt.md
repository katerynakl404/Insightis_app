SplitPane from @devart/ui-react. Use via `window.DevartUI.SplitPane` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `SplitPane.html`): Default, With Foot, Pin Content, Stacked.

## Props

```ts
interface SplitPaneProps {
  /** Pinned above the list's rows: its search. */
  head?: React.ReactNode;
  /** The rule on top (default) — off when the pane is the first thing in its card. */
  ruled?: boolean;
  /** The rows. */
  list: React.ReactNode;
  /** Pinned below the list's rows: an Add. */
  foot?: React.ReactNode;
  /** The content pane — what the list's picked row shows. */
  children: React.ReactNode;
  listWidth?: string;
  /** What is sticky above the pane, as a CSS length. */
  stickyTop?: string;
  /** What is sticky below it — a save band. */
  stickyBottom?: string;
  /** The height of the scrolling window. */
  viewHeight?: string;
  /** Which pane pins and scrolls on its own; the other scrolls with the page. */
  pin?: "content" | "list";
  /** Below this width the panes stack. */
  stackBelow?: number;
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** An Add pinned under the rows, as the search is pinned over them. */

// With Foot
export const WithFoot: Story = { render: () => <Demo withFoot /> };

/** A form beside a preview: the form scrolls with the page, the content pins. */

// Pin Content
export const PinContent: Story = { render: () => <Demo pin="content" /> };

/** A phone's width: the list over the content. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### WithFoot

```jsx
/* With Foot */ compose(S, "WithFoot")
```

### PinContent

```jsx
/* Pin Content */ compose(S, "PinContent")
```

### Stacked

```jsx
/* Stacked */ compose(S, "Stacked")
```
