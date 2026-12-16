DeltaBadge from @devart/ui-react. Use via `window.DevartUI.DeltaBadge` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `DeltaBadge.html`): Default, States, With Period And Format, From Two Values, Sizes.

## Props

```ts
interface DeltaBadgeProps {
  /** The signed change — `4.2`, `-1.3`, `0`. */
  value: number;
  /** Which direction is good for this value: `up` for revenue, `down` for a rate of refunds or churn. */
  goodWhen?: "up" | "down";
  /** Formats the magnitude — the sign is added by the badge. */
  format?: (magnitude: number) => string;
  /** The value is not current: no verdict colour, whatever the direction. */
  muted?: boolean;
  /** Follows the number in the same label — "vs Nov". */
  children?: React.ReactNode;
  flat?: boolean;
  style?: CSSProperties;
  className?: string;
  id?: string;
  /** Text shown on hover and on keyboard focus. A badge is a STATUS, never a control: it carries no action, and a tooltip is  */
  tooltip?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "rounded" | "full";
  tooltipSide?: "top" | "right" | "bottom" | "left";
  rightSlot?: React.ReactNode;
  removeLabel?: string;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** Every direction against both verdicts, and muted. */

// States
export const States: Story = {
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto_auto] items-center gap-x-6 gap-y-3 text-ink-secondary text-xs">
      <span />
      <span>up</span>
      <span>down</span>
      <span>flat</span>
      <span>goodWhen="up"</span>
      <DeltaBadge value={4.2} />
      <DeltaBadge value={-1.3} />
      <DeltaBadge value={0} />
      <span>goodWhen="down"</span>
      <DeltaBadge value={4.2} goodWhen="down" />
      <DeltaBadge value={-1.3} goodWhen="down" />
      <DeltaBadge value={0} goodWhen="down" />
      <span>muted</span>
      <DeltaBadge value={4.2} muted />
      <DeltaBadge value={-1.3} muted />
      <DeltaBadge value={0} muted />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A refund rate going up is red and going down is green — the same arrows as revenue, the opposite verdict.',
      },
    },
  },
};

/** The period it is measured against follows the number; `format` sets the magnitude. */

// With Period And Format
export const WithPeriodAndFormat: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <DeltaBadge value={4.2}>vs Nov</DeltaBadge>
      <DeltaBadge value={-12} format={(n) => `${n} users`}>
        this week
      </DeltaBadge>
      <DeltaBadge
        value={0.35}
        format={(n) => `${n.toFixed(2)} pp`}
        goodWhen="down"
      >
        vs last quarter
      </DeltaBadge>
    </div>
  ),
};

/** `percentChange(previous, current)` — the usual source of `value`. */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### States

```jsx
/* States */ compose(S, "States")
```

### WithPeriodAndFormat

```jsx
/* With Period And Format */ compose(S, "WithPeriodAndFormat")
```

### FromTwoValues

```jsx
/* From Two Values */ compose(S, "FromTwoValues")
```

### Sizes

```jsx
/* Sizes */ compose(S, "Sizes")
```
