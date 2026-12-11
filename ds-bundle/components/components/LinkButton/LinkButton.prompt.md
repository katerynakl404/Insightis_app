LinkButton from @devart/ui-react. Use via `window.DevartUI.LinkButton` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `LinkButton.html`): Primary, In Text, Variants, Secondary Inherits, With Trailing Glyph, Disabled, Inline, As Button, With Tooltip.

## Props

```ts
interface LinkButtonProps {
  /** Render the child element instead of an `<a>` — a router link. */
  asChild?: boolean;
  disabled?: boolean;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  /** Shown on hover and focus; `true` shows the `aria-label`. A disabled link with a tooltip is rendered `aria-disabled`, so  */
  tooltip?: React.ReactNode;
  tooltipSide?: "top" | "right" | "bottom" | "left";
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "white";
  inline?: boolean;
}
```

## Examples

```jsx
// Primary
export const Primary: Story = {};

/** A link takes the size of the text it sits in — that is what makes it a link. */

// In Text
export const InText: Story = {
  render: () => (
    <Typography element="p" textColor="secondary" className="max-w-md">
      A connection has to be added to a workspace and then given a scope in it —
      see <LinkButton href="#">how scopes work</LinkButton> for the difference.
    </Typography>
  ),
};

// Variants
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <LinkButton href="#">Primary — the default</LinkButton>
      <LinkButton href="#" variant="secondary">
        Secondary — the quiet one: it takes the colour around it
      </LinkButton>
      <div className="rounded-md bg-brand-primary p-3">
        <LinkButton href="#" variant="white">
          White — on a solid fill
        </LinkButton>
      </div>
    </div>
  ),
};

/** `secondary` has no colour of its own. It is the link for a name that is read
 *  far more often than it is followed — a row's name, a source in a cell, a
 *  crumb — so it reads as the text around it and says it is a link with the
 *  rule on hover alone. Put it in four surroundings and it is four colours;
 *  `primary` beside it is the brand ink in all four, which is the difference. */
```

### Primary

```jsx
/* Primary */ compose(S, "Primary")
```

### InText

```jsx
/* In Text */ compose(S, "InText")
```

### Variants

```jsx
/* Variants */ compose(S, "Variants")
```

### SecondaryInherits

```jsx
/* Secondary Inherits */ compose(S, "SecondaryInherits")
```

### WithTrailingGlyph

```jsx
/* With Trailing Glyph */ compose(S, "WithTrailingGlyph")
```

### Disabled

```jsx
/* Disabled */ compose(S, "Disabled")
```

### Inline

```jsx
/* Inline */ compose(S, "Inline")
```

### AsButton

```jsx
/* As Button */ compose(S, "AsButton")
```

### WithTooltip

```jsx
/* With Tooltip */ compose(S, "WithTooltip")
```
