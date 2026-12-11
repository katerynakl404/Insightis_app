Avatar from @devart/ui-react. Use via `window.DevartUI.Avatar` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `Avatar.html`): With Fallback, Sizes, Rounding, Initials Follow The Size.

## Props

```ts
interface AvatarProps {
  style?: CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
  asChild?: boolean;
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  size?: "sm" | "md" | "lg" | "xl" | "xs" | "3xs" | "2xs";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
}
```

## Examples

```jsx
// With Fallback
export const WithFallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/broken-link.png" alt="Jane Doe" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
};

// Sizes
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar {...args} key={size} size={size}>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

// Rounding
export const Rounding: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((rounded) => (
        <Avatar {...args} key={rounded} rounded={rounded}>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

/**
 * The initials follow the avatar rather than holding one size at every step:
 * on a 20px mark a 14px letter had no room left, and on a 44px one it sat in
 * the middle of an empty disc. They hold about 40% of the diameter, snapped to
 * the type scale, which is why 20 and 24 share 10px — the scale stops there.
 */
```

### WithFallback

```jsx
/* With Fallback */ compose(S, "WithFallback")
```

### Sizes

```jsx
/* Sizes */ compose(S, "Sizes")
```

### Rounding

```jsx
/* Rounding */ compose(S, "Rounding")
```

### InitialsFollowTheSize

```jsx
/* Initials Follow The Size */ compose(S, "InitialsFollowTheSize")
```
