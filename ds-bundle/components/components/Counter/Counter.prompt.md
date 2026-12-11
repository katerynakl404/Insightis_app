Counter from @devart/ui-react. Use via `window.DevartUI.Counter` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `Counter.html`): Default, Active, States, Sizes, In A List, Widens.

## Props

```ts
interface CounterProps {
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
  size?: "sm" | "md";
  active?: boolean;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

// Active
export const Active: Story = { args: { active: true } };

/** Both states beside each other, and the digits that show where the box widens. */

// States
export const States: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Counter>1</Counter>
      <Counter>10</Counter>
      <Counter active>1</Counter>
      <Counter active>10</Counter>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'One digit is a circle, because the minimum width is the box own height. A second and a third widen the box sideways; the height never moves, so a column of counts still lines up on one baseline and one rung. The box used to be a fixed 1:1 at any value, which read well in a column and spilled its content at three digits.',
      },
    },
  },
};

/** Both steps, and the thing each one sits next to. A size is only right relative to its
 *  neighbour, so neither is shown on its own. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Active

```jsx
/* Active */ compose(S, "Active")
```

### States

```jsx
/* States */ compose(S, "States")
```

### Sizes

```jsx
/* Sizes */ compose(S, "Sizes")
```

### InAList

```jsx
/* In A List */ compose(S, "InAList")
```

### Widens

```jsx
/* Widens */ compose(S, "Widens")
```
