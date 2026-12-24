# Copilot instructions — Ania & Paweł wedding website

The full working guide for AI agents is in [`/AGENTS.md`](../AGENTS.md); architecture is in [`/ARCHITECTURE.md`](../ARCHITECTURE.md); the Polish user manual is in [`/README.md`](../README.md). Follow `AGENTS.md` as the source of truth.

Summary:

- **Stack:** Angular 22 standalone components + signals + SCSS, static output only (no backend). Prettier config: printWidth 100, singleQuote, Angular HTML parser. No test runner/linter — verify with `npm run build` and a browser check.
- **Content:** everything editable is in `src/app/data/wedding.config.ts` (types in `src/app/models/wedding.models.ts`), navigation in `src/app/data/navigation.data.ts`. Never hardcode event data in components.
- **Base path:** the site runs under `/slub-ani-i-pawla/` (dev: `npm start -- --port 4300` → `http://localhost:4300/slub-ani-i-pawla/`). Keep image/video/font URLs relative (`images/…`, `fonts/…`, `videos/…`); `@font-face` rules live inline in `src/index.html`.
- **Constraints:** no login/DB/admin/RSVP/forms/upload; the album is an external Google Drive link; maps only as Google Maps iframe embeds and links (`dirflg=d` / `travelmode=driving`); no third-party UI/icon/font libraries; icons are inline SVG in `shared/components/icon/icon.ts`.
- **Copy:** user-facing text is Polish (wedding date 17 April 2027, 15:00). Empty strings / `null` in config intentionally hide elements; many placeholder texts were explicitly removed by the owner — never re-introduce them.
- **Design:** watercolor-invitation palette (cream, sage/forest, blush/terracotta, olive) via CSS variables in `src/styles.scss`; botanical decorations are line-art olive sprigs (no flower illustrations); respect `prefers-reduced-motion`; keep WCAG AA contrast and 44 px+ touch targets.
- **Hygiene:** run Prettier on changed files, `npm run build`, stop dev servers, never commit `dist/`, `node_modules/`, `.angular/`, test scripts or screenshots. Commits: concise English messages (`feat:`, `fix:`, `content:`, `chore:`, `ci:`). Update `README.md` when config fields, scripts or deployment setup change.
