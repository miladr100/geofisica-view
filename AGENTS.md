# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

GeoView is a Next.js 14 (App Router) corporate website for a Brazilian geophysics company. Single-process app with no databases or external backend services required to run locally.

### Running the dev server

```bash
yarn dev
```

Runs on **port 8080** (`http://localhost:8080`).

### Build & lint

- **Build:** `yarn build` — TypeScript checking is enabled; ESLint is skipped during builds (configured in `next.config.mjs`).
- **Lint:** `yarn lint` (`next lint`) — currently broken due to ESLint 9 / `eslint-config-next@14` incompatibility (`context.getScope is not a function`). The project ships `eslint.config.mjs` (flat config) but `next lint` doesn't properly pick it up. Running `npx eslint .` directly also hits the same react-hooks plugin error. This is a pre-existing issue, not caused by environment setup.

### Environment variables

Copy `.env.example` to `.env.local`. The only required variable for basic functionality is already stubbed. External API integrations (Google Sheets for blog, Resend for contact emails) are **optional** — the app degrades gracefully without them.

### Gotchas

- The `yarn lint` / `next lint` interactive prompt can hang non-interactive shells. Avoid running it without a TTY.
- Google Sheets errors in build logs (`Variáveis de ambiente do Google Sheets não configuradas`) are expected when the Google API keys are not set — the blog section simply returns empty data.
- No automated test suite exists in this project (no `test` script in `package.json`).
