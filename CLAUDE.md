# CLAUDE.md

Read [`AGENTS.md`](AGENTS.md) first — it contains the project rules, commands, constraints and verification checklist. Architecture details are in [`ARCHITECTURE.md`](ARCHITECTURE.md); the human (Polish) documentation is in [`README.md`](README.md).

Key points repeated here for convenience:

- Angular 22 standalone site; all content lives in `src/app/data/wedding.config.ts`.
- Site is served under the base path `/slub-ani-i-pawla/` (dev: `npm start -- --port 4300` → `http://localhost:4300/slub-ani-i-pawla/`). All asset paths must stay relative (`images/…`, `fonts/…`, `videos/…`).
- No backend features (login, DB, forms, RSVP, upload, admin). Maps only as Google Maps iframe/links. No third-party UI/icon/font libraries.
- Keep user-facing copy in Polish; never re-add placeholder texts the user asked to remove.
- Before committing: Prettier on changed files, `npm run build`, browser check when UI changed, stop servers, never commit `dist/`, `node_modules/`, `.angular/` or screenshots.
