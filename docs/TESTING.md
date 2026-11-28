# Testing

Two kinds of tests, each with its own tool.

| Kind                  | Tool                          | Where                      | Run with            |
| --------------------- | ----------------------------- | -------------------------- | ------------------- |
| Unit and component    | Vitest + Testing Library      | next to the code: `*.test.ts(x)` | `npm test`    |
| End-to-end            | Playwright, 5 screen sizes    | `tests/e2e/*.spec.ts`      | `npm run test:e2e`  |

## What to test

- **Pure functions** (`lib/`, `features/*/lib`): inputs and outputs, including edge cases.
- **Components**: what the user sees and does — text, roles, clicks, keyboard — not
  internal state or class lists (checking one key class for a variant is fine).
- **Services**: mock the network, test that bad responses are handled.
- **E2E**: the main journeys (paste text → select a word → see the meaning), SEO files,
  no horizontal scroll on any device.

## How to write a test

Follow **Arrange, Act, Assert**, separated by empty lines, with a sentence as the test name:

```tsx
it('calls onClick when pressed', async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);

  await userEvent.click(screen.getByRole('button'));

  expect(onClick).toHaveBeenCalledTimes(1);
});
```

Query elements the way a user finds them, in this order: `getByRole`, `getByLabelText`,
`getByText`. Use `getByTestId` only as a last resort.

## Before each commit

```bash
npm run check
```
