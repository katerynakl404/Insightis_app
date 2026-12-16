LineChart from @devart/ui-react. Use via `window.DevartUI.LineChart` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `LineChart.html`): Default, Muted, With Headline, Ticks And Shapes.

## Props

```ts
interface LineChartProps {
  /** The points, oldest first. Fewer than two draw nothing. */
  data: readonly LineChartPoint[];
  /** What the line is — "Revenue". The start of the plot's accessible name. */
  label: string;
  /** Formats a value for the tooltip and the accessible name. */
  format?: (value: number) => string;
  /** The indices to label on the axis. Defaults to five, evenly spaced. */
  ticks?: readonly number[];
  /** `muted` — a value that is not current: the line, wash and dot in the inactive ink. */
  variant?: "brand" | "muted";
  /** Height of the plot in px, the axis not counted. */
  height?: number;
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

/** A value that is not current: line, wash and dot in the inactive ink. */

// Muted
export const Muted: Story = { args: { variant: 'muted' } };

/** The headline above it — the value and its change — as on a details panel. */

// With Headline
export const WithHeadline: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-2xl text-ink-primary tabular-nums">
          {money(NOW)}
        </span>
        <DeltaBadge value={percentChange(BEFORE, NOW) ?? 0}>vs Nov</DeltaBadge>
      </div>
      <LineChart {...args} />
    </div>
  ),
};

/** `ticks` chooses which points the axis labels; a falling series; a short one. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Muted

```jsx
/* Muted */ compose(S, "Muted")
```

### WithHeadline

```jsx
/* With Headline */ compose(S, "WithHeadline")
```

### TicksAndShapes

```jsx
/* Ticks And Shapes */ compose(S, "TicksAndShapes")
```
