StepperIndicator from @devart/ui-react. Use via `window.DevartUI.StepperIndicator` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `StepperIndicator.html`): Default, Positions, Vertical, Navigable.

## Props

```ts
interface StepperIndicatorProps {
  steps: StepperIndicatorStep[];
  /** Index of the active step (0-based). */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Which steps can be jumped to. `completed` (the default) is the create-flow rule: going back to correct a port is normal, */
  navigable?: "none" | "completed" | "all";
  onStepSelect?: (index: number) => void;
  size?: "sm" | "md";
  /** Names the rail for assistive tech. */
  "aria-label"?: string;
  className?: string;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** Every position of the rail, from untouched to finished. */

// Positions
export const Positions: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <StepperIndicator {...args} current={0} />
      <StepperIndicator {...args} current={1} />
      <StepperIndicator {...args} current={2} />
    </div>
  ),
};

/** Vertical, at both rungs of `size`. */

// Vertical
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="flex gap-16">
      <StepperIndicator {...args} size="sm" />
      <StepperIndicator {...args} size="md" />
    </div>
  ),
};

/**
 * `navigable` decides which steps answer a click. `completed` is the create-flow
 * rule — going back to correct a step is normal, going forward is not — `all`
 * suits an edit flow, and `none` is a read-out with no navigation at all.
 */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Positions

```jsx
/* Positions */ compose(S, "Positions")
```

### Vertical

```jsx
/* Vertical */ compose(S, "Vertical")
```

### Navigable

```jsx
/* Navigable */ compose(S, "Navigable")
```
