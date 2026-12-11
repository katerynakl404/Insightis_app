StatusLine from @devart/ui-react. Use via `window.DevartUI.StatusLine` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `StatusLine.html`): Default, Tones, Wrapping.

## Props

```ts
interface StatusLineProps {
  /** The tone — `StatusMark`'s three. A name outside them falls back to the note rather than rendering no glyph at all. */
  variant?: "error" | "warning" | "neutral";
  children: React.ReactNode;
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** The note, the warning that has not cost anything yet, the failure that has. */

// Tones
export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <StatusLine variant="neutral">
        Refreshed from the source every 24 hours.
      </StatusLine>
      <StatusLine variant="warning">
        Authorization expires in 3 days.
      </StatusLine>
      <StatusLine variant="error">
        The last refresh failed: the host is not reachable.
      </StatusLine>
    </div>
  ),
};

/** A long sentence wraps under itself; the glyph stays on the first line. */

// Wrapping
export const Wrapping: Story = {
  render: () => (
    <div className="w-72">
      <StatusLine variant="error">
        The last refresh failed because the connection's authorization expired.
        Reauthorize it to load the data again.
      </StatusLine>
    </div>
  ),
};
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### Tones

```jsx
/* Tones */ compose(S, "Tones")
```

### Wrapping

```jsx
/* Wrapping */ compose(S, "Wrapping")
```
