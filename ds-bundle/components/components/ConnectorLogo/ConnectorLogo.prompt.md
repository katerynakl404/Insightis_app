ConnectorLogo from @devart/ui-react. Use via `window.DevartUI.ConnectorLogo` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `ConnectorLogo.html`): ConnectorLogo, Pack, Sizes, In A Small Badge, Fallback And Matching, Catalog Cards.

## Props

```ts
interface ConnectorLogoProps {
  /** The connector, as a name or as its slug — `PostgreSQL`, `postgresql` and `Amazon S3` all resolve to the same mark. */
  connector: string;
  /** Accessible name for the mark. Leave it off when the connector's name is already rendered next to the logo, which is the  */
  label?: string;
  style?: CSSProperties;
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  size?: "sm" | "md" | "lg" | "xs" | "2xs";
}
```

## Examples

```jsx
// ConnectorLogo
export const Page: Story = {
  name: 'ConnectorLogo',
  render: () => (
    <ChangePage group="ConnectorLogo" title="ConnectorLogo">
      <NoPanel
        section={16}
        title="Connector marks as data-URIs, a monogram for the rest"
        why={NOT_UPSTREAM}
      />
      <NoPanel
        section={16}
        title="The DB2 mark — it fell back to a “D”"
        why={NOT_UPSTREAM}
      />
      <NoPanel
        section={16}
        title="The SQLite mark — it fell back to an “S”"
        why={NOT_UPSTREAM}
      />
    </ChangePage>
  ),
};

// Pack
export const Pack: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      {PACK.map((connector) => (
        <ConnectorLogo {...args} connector={connector} key={connector} />
      ))}
    </div>
  ),
};

// Sizes
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      {(['2xs', 'xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <ConnectorLogo {...args} key={size} size={size} />
      ))}
    </div>
  ),
};

/**
 * What `2xs` is for. A `Badge` at `sm` is 20px tall and clips what it holds,
 * so `xs` (24) came out flattened top and bottom; 16 sits inside that pill
 * with 2px of air on each side. Beside it, the same chip at `lg` with `xs`.
 */
```

### Page

```jsx
/* ConnectorLogo */ compose(S, "Page")
```

### Pack

```jsx
/* Pack */ compose(S2, "Pack")
```

### Sizes

```jsx
/* Sizes */ compose(S2, "Sizes")
```

### InASmallBadge

```jsx
/* In A Small Badge */ compose(S2, "InASmallBadge")
```

### FallbackAndMatching

```jsx
/* Fallback And Matching */ compose(S2, "FallbackAndMatching")
```

### CatalogCards

```jsx
/* Catalog Cards */ compose(S2, "CatalogCards")
```
