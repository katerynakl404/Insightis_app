SearchInputWithResults from @devart/ui-react. Use via `window.DevartUI.SearchInputWithResults` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `SearchInputWithResults.html`): Default, Keeps Text, Reset From Outside, Outside Value, Submits Form.

## Props

```ts
interface SearchInputWithResultsProps {
  value?: string;
  clearLabel?: string;
  size?: "sm" | "md" | "lg" | "xl" | "xs";
  variant?: "outline";
  className?: string;
  ref?: React.Ref;
  autoFocus?: boolean;
  "aria-label"?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  /** Enter in the field, with its value; not when Enter picks a result. */
  onSubmit?: (value: string) => void;
  /** What is being searched, as the plural noun the user would say: `connections`, `metrics`, `people in this workspace`. One */
  noun?: string;
  /** Written from `noun` when one is given; this wins when both are. */
  placeholder?: string;
  /** The matches, already filtered by the caller; listed while something is typed. */
  results: readonly T[];
  /** Shown when `results` is empty. Defaults to `No matches`. */
  emptyText?: React.ReactNode;
  /** Defaults to the result's `label`, else its `id`. */
  getResultLabel?: (result: T) => string;
  /** The row: one element that passes the props it receives (the option's role, id, ref and handlers) on to its DOM node. The */
  renderResult?: (result: T) => ReactElement;
  /** A result was picked; then its label goes to `onValueChange`. */
  onSelect?: (result: T) => void;
}
```

## Examples

```jsx
// Default
export const Default: Story = {
  render: (args) => {
    const [picked, setPicked] = useState<string | null>(null);
    const search = usePeopleSearch({
      ...args,
      onClear: () => {
        setPicked(null);
        args.onClear?.();
      },
      onSelect: (person) => {
        setPicked(person.label);
        args.onSelect?.(person);
      },
    });
    return (
      <div className="flex w-96 flex-col gap-3">
        <SearchInputWithResults {...search.props} />
        <Typography variant="p" textColor="secondary">
          {picked ? `Showing ${picked}` : 'Type a name — try “a”.'}
        </Typography>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.click(field);
    await expect(page.queryByRole('listbox')).not.toBeInTheDocument();

    await userEvent.type(field, 'a');
    const list = await page.findByRole('listbox');
    const [row] = within(list).getAllByRole('option');
    await expect(list.clientHeight / (row?.offsetHeight ?? 1)).toBeLessThan(8);
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);

    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Anna Shevchenko');
    await expect(
      canvas.getByText('Showing Anna Shevchenko')
// …

// Keeps Text
export const KeepsText: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <div className="w-96">
        <SearchInputWithResults {...search.props} />
      </div>
    );
  },
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.type(field, 'an');
    await page.findByRole('listbox');
    await userEvent.keyboard('{Escape}');
    await waitFor(() =>
      expect(page.queryByRole('listbox')).not.toBeInTheDocument()
    );
    await expect(field, 'Escape keeps the text').toHaveValue('an');

    // Tab moves focus to the clear button, so the field loses focus
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(field, 'leaving the field keeps the text').toHaveValue('an');

    await expect(
      canvas.getByRole('button', { name: 'Clear Search' })
    ).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClear).toHaveBeenCalledTimes(1);
    await expect(field, 'Enter on the clear button clears').toHaveValue('');
    await expect(field).toHaveFocus();

    await userEvent.type(field, 'an');
    await userEvent.keyboard('{Escape}');
    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: 'Clear Search' })
    ).toHaveFocus();
// …

// Reset From Outside
export const ResetFromOutside: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <div className="flex w-96 flex-col gap-3">
        <SearchInputWithResults {...search.props} />
        <Button variant="secondary" onClick={() => search.setValue('')}>
          Reset filters
        </Button>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.type(field, 'a');
    await within(document.body).findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Anna Shevchenko');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Reset filters' })
    );
    await waitFor(() => expect(field).toHaveValue(''));

    // The reset forgot the pick: its full label lists the result again
    await userEvent.type(field, 'Anna Shevchenko');
    const list = await within(document.body).findByRole('listbox');
    await expect(
      within(list).getByRole('option', { name: 'Anna Shevchenko' })
    ).toBeInTheDocument();
  },
};

/**
 * A value set from outside the field never opens the list, even after the
 * field was typed in and emptied: only typing opens it.
 */
```

### Default

```jsx
/* Default */ compose(S, "Default")
```

### KeepsText

```jsx
/* Keeps Text */ compose(S, "KeepsText")
```

### ResetFromOutside

```jsx
/* Reset From Outside */ compose(S, "ResetFromOutside")
```

### OutsideValue

```jsx
/* Outside Value */ compose(S, "OutsideValue")
```

### SubmitsForm

```jsx
/* Submits Form */ compose(S, "SubmitsForm")
```
