# AGENTS.md — working guide for AI agents

This repository is a **static wedding website for Ania & Paweł** built with **Angular 22** (standalone components, signals, SCSS, no backend). The user is the site owner (not a developer) and communicates mostly in **Polish**. Keep replies short and in Polish; write code, commit messages and this documentation in English.

Human documentation lives in [`README.md`](README.md) (Polish) — update it whenever you change config fields, scripts or deployment setup. Architecture details are in [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Commands

```bash
npm install                 # install dependencies
npm start                   # dev server → http://localhost:4200/slub-ani-i-pawla/
npm start -- --port 4300    # when 4200 is taken → http://localhost:4300/slub-ani-i-pawla/
npm run build               # production build → dist/slub-ani-i-pawla/browser
npx prettier --write <files> # format changed files (printWidth 100, singleQuote, Angular HTML parser)
```

- No unit test runner, no linter. Verify changes with `npm run build` plus a quick browser check (Playwright/Chrome) when UI changed.
- The site is served under the base path `/slub-ani-i-pawla/` (see "Base path" below) — always open URLs **with** that prefix.
- Never commit `dist/`, `node_modules/`, `.angular/` or test artifacts/screenshots.

## Where things live

- **All editable content** is in one file: `src/app/data/wedding.config.ts` (typed by `src/app/models/wedding.models.ts`). Menu order/labels are in `src/app/data/navigation.data.ts`.
- `src/app/data/image-builder.ts` — `buildImage(name, widths, width, height, alt, sizes?, position?)` builds responsive `<img>` metadata from `public/images/<name>-<w>.webp`.
- `src/app/core/utils/` — `date.util.ts` (Polish date + optional time), `map.util.ts` (Google Maps embed/directions URLs, route resolution, address/time/website helpers).
- `src/app/shared/components/` — reusable UI: `header`, `footer`, `location-card`, `route-links`, `wedding-map` (in `components/`), `page-hero`, `section-title`, `icon`, `botanical-sprig`.
- `src/app/components/` — home page sections: `hero`, `welcome`, `photo-album`, `locations`, `timeline`, `wedding-map`.
- `src/app/pages/` — lazy-loaded route pages: `home`, `wedding-plan`, `menu`, `alcohols`, `photobooth`, `locations`, `not-found`.
- `public/` — images (`public/images`, `public/images/alcohols`), videos (`public/videos`), self-hosted fonts (`public/fonts`), favicons, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `_redirects`, `_headers`.
- `src/index.html` — `<base href>`, inline `@font-face` rules, meta/canonical/OG, favicon + font preloads, inline redirect script → base path.
- `src/styles.scss` — CSS custom properties (`:root` theme tokens), reset, typography, buttons, utilities, animations.

## Hard constraints (do not break)

- **Content**: everything is configurable from `wedding.config.ts`; never hardcode event data/text in components.
- **No backend features**: no login, database, admin panel, RSVP, forms, FAQ, reservations or own photo upload. The photo album is an external Google Drive link only when `photoAlbum.url` is configured (`target="_blank"`, `rel="noopener noreferrer"`); currently `url: null` shows a placeholder pill.
- **Maps**: Google Maps only through iframe embeds and links (`https://www.google.com/maps?...&output=embed`, `https://www.google.com/maps/dir/?api=1...`). No coordinates in config, no Leaflet/other map libs, no API keys. Directions are always `travelmode=driving` / `dirflg=d`.
- **No third-party UI/icon/font libraries**. Fonts are self-hosted (`public/fonts`, Cormorant Garamond + Manrope, OFL); icons are hand-drawn inline SVGs in `shared/components/icon/icon.ts` (typed by `IconName`).
- **Language**: user-facing copy is Polish; keep typography codes (`lang="pl"`), aria-labels and alt texts in Polish.
- **Design**: premium/editorial with a watercolor-invitation palette (cream/ivory, sage/forest green, blush/terracotta accents, olive). Use CSS variables from `styles.scss`; avoid hardcoded hex colors. Botanical sprigs are **line-art olive branches** — flower illustrations were tried and rejected by the user; do not bring them back.
- **Keep the config's intentional state**: empty strings / `null` mean "hide this element or show a neutral fallback". Many placeholder/lead texts were explicitly **removed by the user over time** (menu/locations/alcohols intro leads, page hero subtitles, "Informacje o przyjęciu…", "Z miłością,", home section heading, etc.). Do not re-add removed copy; check `git log` if unsure.

## Current content facts (as of last update)

- Wedding: **17 April 2027, 15:00**, city Pruszków. Date is shown with time (`17 kwietnia 2027, godz. 15:00`) wherever `formatWeddingDate` is used.
- Locations (order): `kosciol` (eyebrow **Msza**, timeLabel **Msza**, 15:00, address `ul. Józefa Ignacego Kraszewskiego 23, Pruszków`), `hotel-boss` (eyebrow **Parking & nocleg**, no time row, address `ul. Żwanowiecka 20, 04-849 Warszawa`, `websiteUrl: https://www.hotelboss.pl/` shown under the address on the card and in the map panel), `stary-mlyn` (eyebrow **Przyjęcie**, timeLabel **Przyjęcie**, 17:00, same address as Hotel Boss, note "Stary Młyn znajduje się po drugiej stronie ulicy od Hotelu Boss.").
- Route: `kosciol-hotel-boss` ("Przejazd z kościoła na przyjęcie"); the first route is the default **"Dojazd"** tab of the big map (embedded car route between origin and destination). Tabs 1–3 select locations; cards' "Pokaż na mapie" calls `WeddingMapComponent.select(id)`.
- Cards in wide layout (`/lokalizacje`) alternate picture side: index 1 (Hotel Boss) has the picture on the **right** from **600 px**; `image.position` (`object-position`) is tuned per photo (Hotel Boss is `0% 50%` so the sign is not cropped).
- Alcohols (`/alkohole`): a **table** (not cards) with 6 categories — Wódki, Wódki smakowe, Whisky, Wina, Piwo, Inne — columns Trunek / Liczba butelek (only bottle count, numeric, no volume column). Each item has `name`, optional `description` (subtype), `quantity` (number), `info` (short tasting note: CSS tooltip on hover, expandable detail row on click/tap, `aria-expanded` button) and a 288 px tile image in `public/images/alcohols/`.
- Plan (`/plan-wesela`): timeline of 8 points, first is "Msza ślubna" at 15:00, others `time: null`. Page hero has a **muted looping video background** with poster, separate mobile crop and the image as `prefers-reduced-motion` fallback.
- Photo album: `photoAlbum.url` is currently `null` on purpose — the section shows the `placeholder` pill ("Link do albumu pojawi się wkrótce") and no Drive link. Set a real shared Google Drive URL later to restore the CTA button and note.
- Navigation (`navigation.data.ts`): Start, Plan wesela, Menu, Alkohole, Fotobudka (`/fotobudka`, intentionally only a **placeholder** — `pages.photobooth`: eyebrow/title/accent/text; do not build full content or generate images unless asked), Nasz wspólny album (`/` + fragment `album` → homepage `#album`), Lokalizacje.

## Base path, assets and fonts (easy to break)

- The site is served under **`/slub-ani-i-pawla/`** on **`https://pawel-rawicki.pl/`** (GitHub Pages custom domain, `public/CNAME`):
  - `angular.json` → build option `baseHref: "/slub-ani-i-pawla/"`,
  - `src/index.html` → `<base href="/slub-ani-i-pawla/">` plus a tiny inline script redirecting any path outside the base (e.g. `/`, `/plan-wesela`) to `/slub-ani-i-pawla/…`, preserving query/hash,
  - `public/site.webmanifest` → `start_url`/`scope` `"/slub-ani-i-pawla/"`,
  - `site.siteUrl`, `canonical`/OG/Twitter URLs, `public/robots.txt`, `public/sitemap.xml` use `https://pawel-rawicki.pl/slub-ani-i-pawla/…`.
  - GitHub Pages has no server rewrites, so the deploy workflow (`.github/workflows/deploy.yml`) publishes an artifact with the whole app inside a `slub-ani-i-pawla/` folder, a root `index.html` redirecting to `/slub-ani-i-pawla/`, and a root `404.html` (copy of the app index) that serves deep links like `/slub-ani-i-pawla/plan-wesela`. Root `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` and `icon-*.png` are copied to the root too so `/favicon.ico` works on the domain root. If you change the base path, update the code files above **and** that artifact layout.
- **`buildImage()` returns relative paths without a leading slash** (`images/…`). Do not add `/` — it breaks subpath hosting.
- `@font-face` rules live **inline in `src/index.html`** with relative `url('fonts/…')`, so they resolve against base href. Do not move them back to `styles.scss`: relative URLs fail the Angular CSS resolver, absolute `/fonts/…` break under the subpath.
- `ogImage` stays root-relative (`/images/og-cover.jpg`) because it is concatenated with `site.siteUrl` in `SeoService`.

## Images & video workflow

- Photos are generated locally to WebP with several widths (e.g. hero 960/1600/2400, page heroes 900/1400/2000, mobile crops 480/800/1080, location cards 520/840/1100, album tiles 144/288). Sources are listed in `README.md` ("Zdjęcia, fonty i licencje").
- Home hero (`hero.image`/`imageMobile`) and page heroes (`menu`, `alcohols`, `locations`) are **compositions**: blurred, darkened photo as cover background + smaller whole photo centred with a feathered alpha mask (done with Python/Pillow in temp, files committed in `public/images`). That is how "zoom out / whole photo visible" was achieved — do not replace with a plain crop.
- Page heroes support an optional `video` object (`src`, `srcMobile`, `poster`, `posterMobile`); `PageHeroComponent` renders `<video autoplay muted loop playsinline preload="metadata">` and hides it with `prefers-reduced-motion` (image fallback stays). Video files are H.264 yuv420p, no audio, `faststart` (currently only `pages.plan.hero`).
- `welcome-couple`, `welcome-rings`, `album-confetti`, `album-sparklers` are the couple's private photos; `location-church` is Wikimedia Commons (CC BY-SA 4.0, attribution kept in `photoNote`); hotel/mill photos come from hotel materials; alcohol tiles are product packshots (see README table).

## Code conventions

- Angular 22 standalone components, `changeDetection: ChangeDetectionStrategy.OnPush`, signal inputs (`input()`, `input.required()`), `computed()`, `signal()`, `@if`/`@for`/`@let` control flow (no `*ngIf`/`*ngFor`).
- Small shared components keep inline templates/styles in `.ts`; larger components/pages use `.html` + `.scss` files.
- SCSS uses BEM class names (`.block__element--modifier`) scoped per component; global utilities in `src/styles.scss`. Component style budget warns at 12 kB / errors at 24 kB.
- Animation: `appReveal` / `[appRevealDelay]` (`RevealDirective`, IntersectionObserver) for section entrances; keep `prefers-reduced-motion` support.
- Routing: lazy `loadComponent`, route `title` and `data.seo` (`SeoKey`) — `SeoService` updates title, description, canonical, OG/Twitter on every navigation.
- Icons: add new glyphs to `IconName` union in `wedding.models.ts` and a `@case` in `icon.ts`.
- Accessibility: `aria-label` on navs/maps, `role="tablist"`+arrow keys for map tabs, focus-visible outlines, mobile drawer with focus trap/Escape/scroll lock, min ~44 px touch targets.
- Responsive: mobile-first; check at least 320, 390, 768, 1024, 1440 px — no horizontal overflow, no console errors.

## Verification checklist before committing

1. `npx prettier --write` on changed files.
2. `npm run build` succeeds without new warnings (budgets, unused imports).
3. If UI/routes changed: start dev server (port 4300 if needed), open `http://localhost:<port>/slub-ani-i-pawla/…`, check desktop + mobile, console errors, horizontal overflow, and that changed texts/links are actually visible. You can drive Playwright (Chromium/Chrome) with external scripts, but keep test scripts/screenshots **outside the repo**.
4. Stop any dev/static servers you started.
5. `git status` — only intended files; commit with a concise English message, e.g. `feat: …`, `fix: …`, `content: …`, `chore: …`, `ci: …`.

## AI-related files in this repo

- `AGENTS.md` — this file (rules for agents).
- `ARCHITECTURE.md` — architecture and data-flow overview.
- `CLAUDE.md`, `.github/copilot-instructions.md` — short pointers to `AGENTS.md` for other tools.
