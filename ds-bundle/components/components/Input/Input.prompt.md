Input from @devart/ui-react. Use via `window.DevartUI.Input` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<TooltipProvider>` (full provider chain in README.md — components read theme/i18n from that context).

Variants (see `Input.html`): Allow Digits.

## Props

```ts
interface InputProps {
  /** Characters the field takes; any other typed, pasted or dropped is dropped. */
  allow?: "digits";
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

## Examples

```jsx
// Allow Digits
export const AllowDigits: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', {
      name: 'Port',
    }) as HTMLInputElement;

    await userEvent.click(field);
    field.select();
    await userEvent.keyboard('a');
    await expect(field).toHaveValue('5432');
    await expect(field.selectionStart).toBe(0);
    await expect(field.selectionEnd).toBe(4);

    await userEvent.paste('30s');
    await expect(field).toHaveValue('30');

    document.execCommand('undo');
    await expect(field).toHaveValue('5432');
  },
  render: (args) => (
    <div className="w-72">
      <InputGroup label="Port" inputId="input-allow-digits">
        <InputGroupInput {...args} allow="digits" defaultValue="5432" />
      </InputGroup>
    </div>
  ),
};
```

### AllowDigits

```jsx
/* Allow Digits */ compose(S, "AllowDigits")
```

## Related

`InputGroup`
