---
name: project-conventions
description: Architectural rules, recurring bugs, naming patterns, and code quality observations in this expense tracker codebase
metadata:
  type: project
---

## Architectural Rules

- `App.jsx` is the single stateful owner of `transactions`. Children must not receive `setTransactions` directly.
- `addTransaction` is the single write boundary for new transactions. `deleteTransaction` is the single delete boundary.
- Children own only their local UI state (form fields, filter dropdowns).
- `categories` is a plain array constant defined in `App` and passed as a prop — not a global constant or context.

## amount Coercion Convention

`transaction.amount` is stored as a **string** throughout the data model (both seed data and AddTransaction form output). Any arithmetic on `amount` must coerce with `Number(t.amount)` at the read site. Without this, `sum + t.amount` silently string-concatenates.

- App.jsx correctly uses `Number(t.amount)` in `totalIncome`/`totalExpenses` reducers.
- SpendingChart.jsx correctly uses `Number(t.amount)` in its reduce accumulator.
- Transactions.jsx `money()` helper wraps `Number(n)` before formatting — correct.
- AddTransaction.jsx does NOT normalize to a number at the write boundary; amount leaves the form as a string. This is consistent with the project convention but means every consumer must coerce.

## Known / Confirmed Bugs

### Seed data type mismatch — App.jsx line 13
Transaction id:4 ("Freelance Work") has `type: "expense"` but category `"salary"`. This is a data bug, not a code bug, but it causes that $800 to be counted as an expense in totals and in the chart, which is almost certainly wrong. The description says it is freelance *income*.

### addTransaction uses stale closure — App.jsx line 33
```js
// current (stale closure risk)
const addTransaction = (transaction) => {
  setTransactions([...transactions, transaction]);
};

// correct (functional update)
const addTransaction = (transaction) => {
  setTransactions(prev => [...prev, transaction]);
};
```
Same issue applies to `deleteTransaction` on line 37. In React StrictMode (which this app uses via main.jsx) double-invocation makes this more likely to surface.

### amount validation absent — AddTransaction.jsx line 11
`if (!description || !amount) return` only guards against empty string. It does not prevent:
- Negative amounts (e.g., "-100" passes `min="0"` in HTML but the attribute is bypassable via JS state)
- Zero amounts ("0" is falsy-adjacent but actually passes the check since "0" is truthy)
- Non-numeric strings set programmatically

### Date off-by-one for non-UTC timezones — Transactions.jsx formatDate
```js
const d = new Date(iso); // "2025-01-01" parsed as UTC midnight
d.toLocaleDateString(...)  // shifts to local time — shows Dec 31 in UTC- zones
```
Fix: parse with explicit UTC or split the ISO string manually.

### money() duplicated — Summary.jsx line 1, Transactions.jsx line 3
Identical `Intl.NumberFormat` formatter defined in two separate files. Should be extracted to `src/utils/money.js`.

## Performance Patterns Commonly Missed

- `totalIncome`, `totalExpenses`, `balance` in App.jsx are recomputed every render. With a large transaction list these should be wrapped in `useMemo`.
- `addTransaction` and `deleteTransaction` are recreated every render in App.jsx; should be `useCallback` if passed to memoized children.
- Inline `onClick` arrow functions in Transactions.jsx ledger rows (the confirm+delete handler) create a new function per row per render. Acceptable at this scale; worth noting for larger lists.

## Naming Conventions Observed

- Event handlers: `handleSubmit` in AddTransaction (correct). Filter setters in Transactions use inline arrows — acceptable for simple one-liners.
- Prop callback: `onAdd`, `onDelete` (consistent with React convention).
- Local formatter functions: `money()`, `formatDate()`, `compact()` — lowercase, no "format" prefix inconsistency worth noting.

## Accessibility Observations

- `aria-hidden="true"` used correctly on decorative icons/markers.
- Delete button has `aria-label` — good.
- Form inputs in AddTransaction lack `<label>` elements; placeholders are used instead. Screen readers will not associate labels with inputs.
- `window.confirm()` in Transactions.jsx is not accessible to all assistive technologies and is stylistically inconsistent with a polished UI.

## SpendingChart Notes

- `data` is computed inline during render (no `useMemo`). For the current data scale this is fine.
- `id="barGrad"` on the SVG `linearGradient` is a global DOM id — if `SpendingChart` were ever rendered more than once, the ids would collide and only the first gradient would win.
