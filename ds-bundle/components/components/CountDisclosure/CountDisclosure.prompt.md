CountDisclosure from @devart/ui-react. Use via `window.DevartUI.CountDisclosure` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `CountDisclosure.html`): Default, Opens A Menu, In A Table.

## Props

```ts
interface CountDisclosureProps {
  /** What is shown: "2 workspaces". */
  label: React.ReactNode;
  /** The name read out — say what opens, not only the number ("Show the 2 workspaces of Production DB"). */
  spoken?: string;
  style?: CSSProperties;
  ref?: React.Ref;
  className?: string;
  id?: string;
  /** Shown on hover and focus; `true` shows the `aria-label`. A disabled button with a tooltip is rendered `aria-disabled`, s */
  tooltip?: React.ReactNode;
  asChild?: boolean;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "rounded" | "full";
  fullWidth?: boolean;
  square?: boolean;
  flush?: boolean | "end";
  /** Shows a spinner and blocks pointer interaction while keeping the variant fill (the label is retained). Sets `aria-busy`; */
  isLoading?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}
```

## Examples

```jsx
// Default
export const Default: Story = {};

/** The trigger of a menu that lists what was counted. */

// Opens A Menu
export const OpensAMenu: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <CountDisclosure
          label="3 metrics"
          spoken="Show the 3 metrics that use deals"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>Pipeline value</DropdownMenuItem>
        <DropdownMenuItem>Win rate</DropdownMenuItem>
        <DropdownMenuItem>Deals created</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/**
 * In a column: the label stands on the header's text edge, and a count wider
 * than its column truncates instead of being cut.
 */

// In A Table
export const InATable: Story = {
  render: () => (
    <div className="w-[26rem]">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead>Dataset</TableHead>
            <TableHead className="w-28">Metrics</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>deals</TableCell>
            <TableCell>
              <CountDisclosure label="2 metrics" spoken="Show 2 metrics" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>contacts</TableCell>
            <TableCell>
              <CountDisclosure
                label="12 metrics and views"
                spoken="Show 12 metrics and views"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### OpensAMenu

```jsx
/* Opens A Menu */ compose(S, "OpensAMenu")
```

### InATable

```jsx
/* In A Table */ compose(S, "InATable")
```
