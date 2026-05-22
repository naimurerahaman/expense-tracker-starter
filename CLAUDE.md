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
- Everything — seed data, form state, filter state, totals, render — lives in the single `App` component in `src/App.jsx`. There are no other components, hooks, contexts, or utility modules. New features start here; splitting into components is fair game.
- Transactions are in-memory only (initial array in `useState`); there is no persistence layer, API, or storage. Refreshing the page resets the list.
- `transaction.amount` is stored as a **string** (both the seed data and the `useState`-bound `<input type="number">` value). The income/expense reducers do `sum + t.amount`, which means totals concatenate strings rather than add numbers — this is the known intentional bug. Coerce with `Number(...)` (or fix at the input boundary) when working on the totals.

## Lint config

ESLint flat config (`eslint.config.js`) extends `@eslint/js` recommended plus `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` (vite preset). `no-unused-vars` ignores identifiers matching `^[A-Z_]` so unused PascalCase imports / `UPPER_SNAKE` constants won't error. `dist` is globally ignored.
