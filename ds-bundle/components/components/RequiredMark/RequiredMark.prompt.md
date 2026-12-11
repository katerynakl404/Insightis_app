RequiredMark from @devart/ui-react. Use via `window.DevartUI.RequiredMark` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `RequiredMark.html`): Default, Follows The Label Size.

## Examples

```jsx
// Default
export const Default: Story = {};

/** It follows the label's size rather than naming one of its own. */

// Follows The Label Size
export const FollowsTheLabelSize: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Typography className="text-xs" element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
      <Typography element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
      <Typography className="text-base" element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
    </div>
  ),
};
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### FollowsTheLabelSize

```jsx
/* Follows The Label Size */ compose(S, "FollowsTheLabelSize")
```
