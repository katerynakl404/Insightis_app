ToastMessage from @devart/ui-react. Use via `window.DevartUI.ToastMessage` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `ToastMessage.html`): Toast, Toast on a phone, Message, Appearances, States, Variants, With Action, On A Phone, From The Bottom On A Phone, Clears A Pinned Bar.

## Props

```ts
interface ToastMessageProps {
  variant?: "info" | "error" | "success" | "warning";
  message: React.ReactNode;
  description?: string;
  action?: ToastAction;
  icon?: React.ReactNode;
  duration?: number;
  onClose?: () => void;
  /** Accessible label for the close button. */
  closeLabel?: string;
  style?: CSSProperties;
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

```jsx
// Toast
export const Page: Story = {
  name: 'Toast',
  render: () => (
    <ChangePage group="Toast" title="Toast">
      <ChangeCase
        after={
          <TryIt action="Fire them — bottom-right, one column of one width">
            <Button
              onClick={() => fire(toast, 'bottom-right')}
              size="sm"
              variant="secondary"
            >
              Test three connections
            </Button>
          </TryIt>
        }
        afterNote="every toast at the Toaster's --width, 356px"
        before={
          <TryIt action="Fire them — bottom-left, each its own width">
            <div className="flex items-center">
              <Button
                onClick={() => fire(upstreamToast, 'bottom-left')}
                size="sm"
                variant="secondary"
              >
                Test three connections
              </Button>
              {/* One Toaster for the page; it is fixed to the window, so where
                  it sits in the tree draws nothing here. */}
              <Toaster expand />
            </div>
          </TryIt>
        }
        beforeNote="each toast fits its own message"
        beforeSource={
          <>
            the developers' own <Code>toast</Code> and <Code>ToastMessage</Code>
            , vendored unchanged from their 1.4.0 into{' '}
            <Code>changes/upstream/Toast</Code>, fired into the same{' '}
            <Code>Toaster</Code> as the After half — only the corner differs.
// …

// Toast on a phone
export const OnAPhone: Story = {
  name: 'Toast on a phone',
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => (
    <ChangePage
      group="Toast"
      intro="Opens at a 320px viewport, because both halves below only exist under sonner's own 600px rule. At desktop width neither the cap nor the corner changes anything."
      title="Toast"
    >
      <ChangeCase
        after={
          <TryIt action="Fire one — it fits, and it rises from the bottom">
            <Button
              onClick={() => fireOne(toast)}
              size="sm"
              variant="secondary"
            >
              Test a connection
            </Button>
          </TryIt>
        }
        afterNote="288px at a 320 window, bottom-center, 16px clear of the edge"
        before={
          <TryIt action="Fire one — 356px wide, top right">
            <div className="flex items-center">
              <Button
                onClick={() => fireOne(upstreamToast)}
                size="sm"
                variant="secondary"
              >
                Test a connection
              </Button>
              <Toaster />
            </div>
          </TryIt>
        }
        beforeNote="356px at a 320 window — 52px of it past the right edge"
        beforeSource={
          <>
            the developers' own <Code>toast</Code>, vendored unchanged into{' '}
// …

// Message
export const Message: Story = {
  render: (args) => (
    <div className="w-80">
      <ToastMessage {...args} />
    </div>
  ),
};

/**
 * Every toast appearance, rendered statically.
 *
 * `toast()` is imperative — Sonner only paints a toast after a click — so the
 * trigger-button stories below show none of the four variants at rest. These
 * are the same `ToastMessage` primitives Sonner renders inside the portal,
 * mounted inline so success / info / warning / error and the optional
 * description, action button, close button and countdown strip are all visible
 * without interaction.
 */
```

### Page

```jsx
/* Toast */ compose(S, "Page")
```

### OnAPhone

```jsx
/* Toast on a phone */ compose(S, "OnAPhone")
```

### Message

```jsx
/* Message */ compose(S2, "Message")
```

### Appearances

```jsx
/* Appearances */ compose(S2, "Appearances")
```

### States

```jsx
/* States */ compose(S2, "States")
```

### Variants

```jsx
/* Variants */ compose(S2, "Variants")
```

### WithAction

```jsx
/* With Action */ compose(S2, "WithAction")
```

### OnAPhone2

```jsx
/* On A Phone */ compose(S2, "OnAPhone")
```

### FromTheBottomOnAPhone

```jsx
/* From The Bottom On A Phone */ compose(S2, "FromTheBottomOnAPhone")
```

### ClearsAPinnedBar

```jsx
/* Clears A Pinned Bar */ compose(S2, "ClearsAPinnedBar")
```
