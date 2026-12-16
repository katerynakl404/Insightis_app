Sparkline from @devart/ui-react. Use via `window.DevartUI.Sparkline` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `Sparkline.html`): Default, Variants, Shapes, In A Row, Labelled, Geometry.

## Props

```ts
interface SparklineProps {
  /** The values, oldest first. Fewer than two draw nothing. */
  points: readonly number[];
  width?: number;
  height?: number;
  /** `brand` — the line in the brand ink. `current` — the line quiet, the latest point the brand. `muted` — a value that is n */
  variant?: "brand" | "muted" | "current";
  /** Wash the space under the line at 10% of its ink. */
  area?: boolean;
  /** The accessible name. Without it the line is decoration (`aria-hidden`) — the number beside it already says the value. */
  label?: string;
  ref?: React.Ref;
  style?: CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** The three variants, with and without the area under the line. */

// Variants
export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto] items-center gap-x-6 gap-y-3 text-ink-secondary text-xs">
      <span>brand</span>
      <Sparkline points={TREND} />
      <Sparkline points={TREND} area />
      <span>current</span>
      <Sparkline points={TREND} variant="current" />
      <Sparkline points={TREND} variant="current" area />
      <span>muted</span>
      <Sparkline points={TREND} variant="muted" />
      <Sparkline points={TREND} variant="muted" area />
    </div>
  ),
};

/** Shapes the curve must not invent anything for: a fall, a flat run, one spike, two points. */

// Shapes
export const Shapes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Sparkline points={FALLING} variant="current" />
      <Sparkline points={FLAT} variant="current" />
      <Sparkline points={SPIKE} variant="current" />
      <Sparkline points={[3, 8]} variant="current" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The spline’s control points are clamped to the two values they join, so a flat run stays flat and the spike does not ring on either side. Fewer than two points draw nothing.',
      },
    },
  },
};

/** In place: beside the value it qualifies, in a list row. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Variants

```jsx
/* Variants */ compose(S, "Variants")
```

### Shapes

```jsx
/* Shapes */ compose(S, "Shapes")
```

### InARow

```jsx
/* In A Row */ compose(S, "InARow")
```

### Labelled

```jsx
/* Labelled */ compose(S, "Labelled")
```

### Geometry

```jsx
/* Geometry */ compose(S, "Geometry")
```
