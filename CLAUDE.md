# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install dependencies (required after a fresh clone; without it `vite` is not on PATH and `npm run dev` fails).
- `npm run dev` — start the Vite dev server at http://localhost:5173.
- `npm run build` — production build via Vite into `dist/`.
- `npm run preview` — serve the built `dist/` for a local prod-mode check.
- `npm run lint` — ESLint over `**/*.{js,jsx}`.

There is no test runner configured; do not invent `npm test` commands.

## Architecture

This is the starter project for Mosh's Claude Code course. The README states the codebase is *intentionally* buggy, messy, and ugly — refactors happen during the course. Treat smells as material to work on, not as conventions to preserve.

- Stack: React 19 + Vite 7, plain JSX (no TypeScript), no router, no state library, no backend.
- Entry: `index.html` → `src/main.jsx` (mounts `<App />` in `StrictMode`) → `src/App.jsx`.
- Transactions are in-memory only (initial array in `useState` in `App`); there is no persistence layer, API, or storage. Refreshing the page resets the list.

### Component layout

`App` is the only stateful owner of the transactions list and the source of truth for derived totals. Each child component owns its own local UI state — don't lift form or filter state back into `App` unless something else needs it.

- `src/App.jsx` — holds `transactions` + the `categories` constant, computes `totalIncome` / `totalExpenses` / `balance` (with `Number(t.amount)` coercion — see note below), and renders the three children. Exposes a single `addTransaction(t)` callback to children rather than handing out `setTransactions`.
- `src/Summary.jsx` — pure presentational. Props: `totalIncome`, `totalExpenses`, `balance`.
- `src/AddTransaction.jsx` — owns form state (`description`, `amount`, `type`, `category`). Mints `id`/`date` for the new row and calls `onAdd(transaction)`. Props: `categories`, `onAdd`.
- `src/Transactions.jsx` — owns filter state (`filterType`, `filterCategory`) and renders the filter dropdowns + table. Props: `transactions`, `categories`.

### `amount` is a string

`transaction.amount` is stored as a **string** (both the seed data and the `<input type="number">`-bound value in `AddTransaction`). The reducers in `App.jsx` now coerce with `Number(t.amount)` before summing — without that, `sum + t.amount` concatenates strings (the original intentional bug). If you add new code that does arithmetic on `amount`, coerce at the read site, or normalize to `Number` at the write boundary in `AddTransaction.handleSubmit`.

## Lint config

ESLint flat config (`eslint.config.js`) extends `@eslint/js` recommended plus `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` (vite preset). `no-unused-vars` ignores identifiers matching `^[A-Z_]` so unused PascalCase imports / `UPPER_SNAKE` constants won't error. `dist` is globally ignored.
