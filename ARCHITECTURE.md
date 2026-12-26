# Architecture — Ania & Paweł wedding website

Static single-page application built with **Angular 22** (standalone components, signals, SCSS). No backend, no database, no runtime API calls except Google Maps iframes/links and an optional external Google Drive album link (when configured). Everything visitors read comes from one typed config object.

Related documents: [`AGENTS.md`](AGENTS.md) (agent rules & gotchas), [`README.md`](README.md) (Polish user manual, deployment and licenses).

## 1. High-level shape

```text
src/index.html ──► src/main.ts ──► bootstrapApplication(AppComponent, appConfig)
                                      │
                    ┌─────────────────┼───────────────────────────┐
                    │                 │                           │
              AppComponent      provideRouter(routes,        SeoService (root)
          (skip-link, header,   withInMemoryScrolling)      title/description/OG/
          router-outlet,                                    canonical on every
          footer)                                           NavigationEnd
                    │
             lazy route components (pages/*)
                    │
     ┌──────────────┼──────────────┬─────────────────┬────────────────┐
     ▼              ▼              ▼                 ▼                ▼
  HomePage    WeddingPlanPage   MenuPage       AlcoholsPage     LocationsPage
  (hero,       (page-hero,     (page-hero,     (page-hero,      (page-hero,
   welcome,     timeline)       intro,          intro,           intro, route-links,
   album,                       menu grid)      alcohols table)  wedding-map,
   locations)                                                     location cards)
```

Static assets (`public/`) are copied verbatim into `dist/slub-ani-i-pawla/browser/` by the Angular builder. Production build: `npm run build` (budgets: initial 800 kB warn / 1.5 MB error; component style 12 kB warn / 24 kB error).

## 2. Routes, layout and base path

| Path (under base) | Component         | `data.seo`   | Notes                                                              |
| ----------------- | ----------------- | ------------ | ------------------------------------------------------------------ |
| `/`               | `HomePage`        | `home`       | `hero`, `welcome`, `photo-album`, `locations` sections             |
| `/plan-wesela`    | `WeddingPlanPage` | `plan`       | page hero with video background + `timeline`                       |
| `/menu`           | `MenuPage`        | `menu`       | page hero + 7 menu category cards (empty state per category)       |
| `/alkohole`       | `AlcoholsPage`    | `alcohols`   | page hero + interactive alcohols table                             |
| `/fotobudka`      | `PhotoboothPage`  | `photobooth` | placeholder page (title + short text, no hero)                     |
| `/lokalizacje`    | `LocationsPage`   | `locations`  | page hero + "Dojazd" block on top, wide alternating location cards |
| `**`              | `NotFoundPage`    | `notFound`   | friendly 404 page with link home                                   |

- All routes are lazy (`loadComponent`), declared in `src/app/app.routes.ts`; titles live on route config, descriptions in `WEDDING_CONFIG.seo`. `SeoService` subscribes to `NavigationEnd` and updates title, meta description, Open Graph/Twitter tags and `<link rel="canonical">` (`siteUrl + path`).
- `withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })`.
- **Base path `/slub-ani-i-pawla/` on `https://pawel-rawicki.pl/`**: GitHub Pages custom domain (`public/CNAME`), `baseHref` `"/slub-ani-i-pawla/"` in `angular.json`, `<base href="/slub-ani-i-pawla/">` + inline redirect script in `src/index.html` (any path outside the base → `/slub-ani-i-pawla/<path>` preserving query/hash), `start_url`/`scope` in `public/site.webmanifest`, and `site.siteUrl`/`canonical`/OG/`robots.txt`/`sitemap.xml` all using `https://pawel-rawicki.pl/slub-ani-i-pawla/…`. All asset URLs are relative (`images/…`, `fonts/…`, `videos/…`).
- `AppComponent` holds the shell: skip link, fixed `app-header` (transparent over home hero, solid after scroll / on subpages; mobile drawer with focus trap, Escape and body scroll lock), `<router-outlet>`, `app-footer`.

## 3. Configuration & data model

`src/app/models/wedding.models.ts` defines the typed shape; `src/app/data/wedding.config.ts` is the single source of content:

- `site` (`name`, `siteUrl`, `ogImage`), `couple`, `wedding` (`date` ISO, `dateFallback`, `city`), `hero`, `welcome`, `photoAlbum`.
- `locations: WeddingLocation[]` — `id`, `kind` (`church | reception | venue`), `eyebrow`, `name`, `shortName`, `address | null`, `timeLabel | null`, `time | null`, `details | null`, `image` (`ResponsiveImage`), `mapQuery`, `ctaLabel`, `websiteUrl | null`, `websiteLabel | null`, `photoNote | null`.
- `routes: WeddingRoute[]` — `id`, `label`, `originId`, `destinationId`; resolved at runtime by `resolveWeddingRoutes()` into names + Google Maps directions URL.
- `pages.*` — per-page hero (`eyebrow`, `title`, `accent`, `subtitle`, `image`, optional `imageMobile`, optional `video`) and intro/notes/empty-state messages. Empty string hides the element (`SectionTitleComponent` hides empty eyebrow/accent/lead; `PageHeroComponent` hides empty subtitle and switches to `image` when reduced motion).
- `schedule: TimelineEvent[]` — 8 points, `time | null`, `title`, `description | null`, `icon` (`TimelineIcon`).
- `menuCategories: MenuCategory[]` — `items: MenuItem[]` (currently empty → placeholder `pages.menu.emptyMessage`).
- `alcoholCategories: AlcoholCategory[]` — `icon` (`AlcoholIcon`), `items: AlcoholItem[]` with `name`, `description | null` (subtype), `quantity | null` (bottle count), `info | null` (tasting note), `image | null`.
- `seo: Record<SeoKey, { title, description }>`.
- `navigation.data.ts` — `NAV_ITEMS` (`index`, `label`, `path`) used by header (desktop + mobile) and footer.

`buildImage(name, widths, width, height, alt, sizes?, position?)` in `data/image-builder.ts` produces `ResponsiveImage` (`src`, `srcset`, `sizes`, `alt`, `width`, `height`, `position`) pointing at `public/images/<name>-<w>.webp` with **relative** paths.

## 4. Core utils

- `core/utils/date.util.ts` — `formatWeddingDate(date, fallback)`: Polish long date via `Intl.DateTimeFormat('pl-PL')`; if the ISO string contains a time (`HH:MM`), it appends `, godz. HH:MM` (e.g. `17 kwietnia 2027, godz. 15:00`). Invalid/missing → fallback.
- `core/utils/map.util.ts`:
  - `buildGoogleMapsEmbedUrl(query)` → `https://www.google.com/maps?q=…&z=14&hl=pl&output=embed`
  - `buildGoogleMapsRouteEmbedUrl(origin, destination)` → `…?saddr=…&daddr=…&dirflg=d&output=embed&hl=pl&z=10` (car route)
  - `buildGoogleMapsDirectionsUrl(destination, origin?)` → `https://www.google.com/maps/dir/?api=1&…&travelmode=driving`
  - `getLocationMapQuery(location)` → `address` if set, else `mapQuery`, else `name`.
  - `getLocationAddressText` (placeholder `Adres podamy wkrótce`), `getLocationTimeText` (`Etykieta · 15:00` or `· godzina wkrótce`), `isAddressMissing`, `isTimeMissing`.
  - `getLocationDetailsText(location)` → trimmed `details` or `null` (no placeholder shown).
  - `resolveWeddingRoutes(routes, locations)` → `ResolvedWeddingRoute[]` (`originName/ShortName`, `destinationName/ShortName`, `url`).

## 5. Components & interaction flows

### Home page (`pages/home`)

1. `app-hero` — full-viewport hero. Background: `<picture>` with `hero.image` (desktop, 2400×1543 composite) and `hero.imageMobile` (≤767 px, 1080×1920 composite); `object-fit: cover`. Content is a column split into `.hero__top` (eyebrow + `h1` names with `aria-label`, aria-hidden visual spans) and `.hero__bottom` (date + city pill, CTA buttons to `/plan-wesela` and `/lokalizacje`). Scroll cue anchors to `#powitanie`. No decorative sprig in the hero (removed).
2. `app-welcome` (`#powitanie`) — `SectionTitleComponent` (eyebrow, two-part title, optional lead), paragraphs, signature lines (`signature: string[]`, rendered as italic emphasis) and a collage: arch-shaped main image (`welcome.image`, 4:5), small tilted detail photo (`welcome.detailImage`, 4:3), round `A&P` seal, branch sprig.
3. `app-photo-album` (`#album`) — dark section; title/lead/body copy, hint list, collage of `image` (4:5) + `secondaryImage` (16:11) + heart badge. When `photoAlbum.url` is set, shows gold/terracotta CTA `<a target="_blank" rel="noopener noreferrer">` (Google Drive) plus note; when `url` is `null`/empty, shows a dashed pill placeholder (`photoAlbum.placeholder`) instead.
4. `app-locations` (`#lokalizacje`) — "Dojazd" block (header `TRASA / Dojazd`, `<app-route-links>` cards with "Wyznacz trasę", `<app-wedding-map [routes]>`), then three `<app-location-card>` items and a centered "Wszystkie lokalizacje" link to `/lokalizacje`. `showOnMap(id)` → `WeddingMapComponent.select(id)`.

### Locations page (`/lokalizacje`)

Same blocks with the "Dojazd" block **above** wide alternating location cards (`[wide]="true"`, `[flip]="i % 2 === 1"`). Wide layout is a 2-column grid from **600 px** (`location-card.scss`); pictures alternate sides (Kościół left, Hotel Boss right, Stary Młyn left). Below 600 px cards stack vertically. Intro section title has eyebrow + title only (lead/subtitle removed).

### `app-location-card`

Inputs `location`, `index`, `wide`, `flip`; output `showOnMap`. Renders image (`object-position` from `location.image.position`), optional `photoNote` pill, eyebrow + index, name, facts list: address (with placeholder state), optional website link (under the address, new tab, `rel="noopener noreferrer"`), optional time row; optional details paragraph; embedded Google Maps iframe (`loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`) and actions: "Nawiguj do…" (gold button → directions URL) + "Pokaż na mapie" button.

### `app-wedding-map` + `app-route-links`

`WeddingMapComponent` inputs: `locations`, `routes` (resolved), `idPrefix`. Internal view model (`MapView`): route views first (`key = 'route:<id>'`, DOM id `…-tab-route-<id>`), then location views (`key = location.id`, DOM id `…-tab-<id>`). Default active view = first route (if any) → the "Dojazd" tab. Tabs follow the ARIA tablist pattern with arrow/Home/End keyboard navigation (`onTabKeydown`). Route view: iframe with `buildGoogleMapsRouteEmbedUrl` (car route), panel with route label, origin/destination names + addresses and "Wyznacz trasę" button. Location view: iframe with place query, pin pill, panel with address/time/details, "Nawiguj…" button and website link under the address. `select(id)` (public, used by cards/pages) switches to a location and optionally scrolls to the map. Tabs labels: `Dojazd` + numbered location short names.

### `app-alcohols-page` (table)

- State: `opened = signal<string | null>(null)` keyed as `${categoryId}|${itemName}`.
- Table: `<thead>` (Trunek / Liczba butelek), one `<tbody>` per category with a gradient group header row (icon + category name), then item rows: `<th scope="row">` with thumbnail (48 px, 288 px source) and a `<button class="alcohols-table__name-btn" [attr.aria-expanded] [attr.aria-controls]>` (name + chevron) plus optional subtype under it; right-aligned numeric quantity cell.
- Hover tooltip: `.alcohols-table__tip` (absolutely positioned inside the name cell) fades in on `:hover` / `:focus-within`; hidden on `(hover: none)` and `≤767px`; hidden while the row is open.
- Click / tap on the row (or button) toggles an extra detail row (`colspan=2`) with `item.info`, animated; chevron rotates. Above 768 px the table wrapper uses `overflow: visible` so tooltips are not clipped (corner radii applied to header cells).
- Row hover/open tint uses the sand token.

### `/plan-wesela` and `app-page-hero`

`PageHeroComponent` renders `<section class="page-hero">` with `.page-hero__media`: `<picture>` (image + optional mobile source) as base layer, plus optional `<video class="page-hero__video">` when `config.video` is set (`autoplay muted loop playsinline preload="metadata"`, `poster`; mobile variant chosen via `matchMedia('(max-width: 767px)')` computed signals). A gradient veil sits above the media (z-index -1) and the centered content (eyebrow, optional subtitle, `h1` with accent span) above it. Under `prefers-reduced-motion: reduce` the video is hidden and the still image remains. No sprig decoration (removed).

`WeddingPlanPage`: page hero (video background `public/videos/plan-bg.mp4` / `plan-bg-mobile.mp4`, posters, `header-plan` / `header-plan-mobile` image fallback — frames from the same video) + `app-timeline` (alternating timeline of `schedule`; first item `Msza ślubna` 15:00).

### `/fotobudka`

`PhotoboothPage`: placeholder only — centered `app-section-title` (`pages.photobooth`: `eyebrow`, `title`, `accent`, `text`) on ivory background, no hero image, no backend. Replace with real content when ready.

### `/menu`

Page hero (composite image on blurred backdrop, zooms changed a few times — currently foreground fits height 520/1000 desktop, width 960/1440 mobile) + intro title ("Smaki, które _poznamy razem_", lead empty) + grid of category cards; empty `items` shows `page.emptyMessage`.

### Header / footer / misc

- `HeaderComponent`: transparent on home at top → `site-header--solid` after ~32 px scroll; desktop nav (`RouterLinkActive`, `ariaCurrentWhenActive="page"`), CTA "Plan dnia" → `/plan-wesela`, mobile hamburger opens an overlay dialog (`role="dialog"`, `aria-modal`, focus trap, Escape, body `is-locked`, restores focus).
- `FooterComponent`: dark section with names, date, lead text, page nav, quick facts, "Wróć na górę", decorative olive branch; `home` route scroll fallback.
- `IconComponent` (`shared/components/icon/icon.ts`): switch over `IconName` returning inline SVG paths (stroke `currentColor`), `size`/`strokeWidth` inputs.
- `BotanicalSprigComponent`: three inline SVG line-art olive sprigs (`branch`, `divider`, `arch`) using `currentColor`; purely decorative (`aria-hidden`). Flowers were tried and rejected — keep line-art leaves.
- `RevealDirective` (`appReveal`, `appRevealDelay`): adds a visible class via `IntersectionObserver` when the element enters the viewport; one-shot; styles in `styles.scss`.

## 6. Styling & theming

- Global tokens and base styles live in `src/styles.scss` (`:root`): cream `--ivory #faf5ee`, `--paper #fffdf9`, `--sand #f1e5d8`, `--sand-deep #e2d1c0`, ink `--espresso #2f2a26`, `--stone #6d6259`, `--stone-light #93877d`, greens `--forest #2b352c`, `--forest-soft #37443a`, `--olive #7f8f6c`, and the old-gold tokens re-pointed to a blush/terracotta family: `--gold #c98f7c`, `--gold-soft #f2c7b2`, `--gold-ink #9a5644`. Shadows, radii, spacing (`--section`, `--gutter`, `--container`) and easings are variables too.
- Utilities in `styles.scss`: `.container`, `.eyebrow` (+ `--center`), `.theme-dark`, `.grain` (noise SVG data-URI), `.btn` with `--gold`, `--light`, `--ghost`, `--ghost-light`, `--sm`, `.text-link`, `.sr-only`, `.skip-link`, `rise-in` animations.
- Component SCSS is scoped (default Angular emulated encapsulation), BEM naming, mobile-first media queries; heavy use of `clamp()`, grid/flex, `aspect-ratio`, `object-fit: cover`, `-webkit-backdrop-filter` where needed.
- Fonts: Cormorant Garamond (display, incl. italic) and Manrope (body), WOFF2 in `public/fonts`, `@font-face` declared **inline in `src/index.html`** with unicode-range subsetting; preload for three key files.

## 7. Assets pipeline (how files were produced)

- **Images**: optimised WebP variants generated offline with Python/Pillow (LANCZOS, quality ~76–84, `method=6`). Location cards: 4:3, widths 520/840/1100. Album/welcome: 4:5 (or 4:3 for the small welcome detail, 16:11 for the small album tile). Heroes: home 2400×1543 desktop + 1080×1920 mobile; page heroes 2:1 (900/1400/2000) + 3:4 mobile (480/800/1080). Several hero/photo backgrounds are **composites** (blurred, darkened cover background + smaller whole photo with a feathered alpha mask) to keep the full picture visible ("zoom out").
- **Alcohol tiles**: `public/images/alcohols/<id>-144.webp` and `-288.webp`, square white canvas 288×288, source scaled to fit 264 px box, centred. Displayed 48×48 px in the table.
- **Video**: source HEVC 10-bit phone clip → H.264 yuv420p without audio, `+faststart`: `public/videos/plan-bg.mp4` (1280×720) and `plan-bg-mobile.mp4` (576×720, cropped to portrait around the couple) plus JPG posters (`plan-video-poster*.jpg`). Referenced from `pages.plan.hero.video`.
- **Brand assets**: favicon set and PWA icons; `og-cover.jpg` (1200×630) is generated with Pillow from a frame of the couple's private video (names, section list, "17 KWIETNIA 2027 · PRUSZKÓW"). No stock/Unsplash photos remain — all photos are the couple's own or selected by them (church, hotel, products).
- **Fonts**: static OFL files from Google Fonts, stored in `public/fonts` with license text files.

## 8. Performance, SEO, accessibility

- Initial bundle ≈ 130–140 kB raw; routes are lazy chunks. Images are `loading="lazy"` except hero/page-hero image (`fetchpriority="high"`), `decoding="async"`, responsive `srcset`/`sizes`.
- Google Maps iframes are `loading="lazy"` and sandboxed only by iframe defaults; maps never load JS SDK. All links opening new tabs use `rel="noopener noreferrer"`.
- Reduced motion: `RevealDirective`, hero zoom (`hero-zoom`, `hero-drift`), scroll cue, video background (`display: none`) and rise-in animations honour `prefers-reduced-motion`.
- A11y: semantic landmarks (`header`, `main` via router outlet content, `footer`, `section` with `aria-label`/`aria-labelledby`), skip link, visible `:focus-visible`, ARIA tabs in map, `aria-expanded` on alcohol rows, dialog semantics + focus trap in mobile menu, alt texts in Polish, minimum 44–52 px touch targets.
- SEO: per-route `<title>`, meta description, canonical, Open Graph, Twitter card (via `SeoService`); `public/robots.txt`, `public/sitemap.xml` (base-path URLs), `site.webmanifest`, `theme-color`.
- HTML sanitisation: `DomSanitizer.bypassSecurityTrustResourceUrl` only for constructed Google Maps URLs from config strings; map query strings are `encodeURIComponent`-escaped.

## 9. Deployment & hosting

- **GitHub Actions** (`.github/workflows/deploy.yml`): on push to `main` / manual dispatch → Node 24, `npm ci`, `npm run build`, then rearranges the artifact so the app lives under `/slub-ani-i-pawla/`: everything moves into `pages/slub-ani-i-pawla/`, `pages/index.html` is a tiny redirect to `/slub-ani-i-pawla/` (noindex), `pages/404.html` is a copy of the app index (GitHub Pages serves it for deep links like `/slub-ani-i-pawla/plan-wesela`; its inline script redirects paths outside the base), `CNAME`, favicon/icon files (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) are copied to the root (so `/favicon.ico` works on the domain root too), root `index.html` has favicon links, and `.nojekyll` added. Uploaded via `actions/upload-pages-artifact@v3` (path `dist/slub-ani-i-pawla/browser/pages`) and deployed with `actions/deploy-pages@v4`. Repo settings: Settings → Pages → Source: GitHub Actions, Custom domain `pawel-rawicki.pl` (`public/CNAME`), Enforce HTTPS. DNS: A records for `@` → GitHub Pages IPs, CNAME `www` → `czogran.github.io`. Resulting URL: **https://pawel-rawicki.pl/slub-ani-i-pawla/** (root redirects there).
- **Netlify / Cloudflare Pages**: `public/_redirects` (`/* /index.html 200`) and `public/_headers` (security/cache headers) are copied into the build; publish the files under a `slub-ani-i-pawla/` folder with a root redirect to `/slub-ani-i-pawla/`.
- **Apache**: `.htaccess` with `RewriteBase /slub-ani-i-pawla/` and fallback to `index.html` inside the `slub-ani-i-pawla/` folder. **Nginx**: `location /slub-ani-i-pawla/ { try_files $uri $uri/ /slub-ani-i-pawla/index.html; }`.
- Domain/path changes require updating `site.siteUrl`, `src/index.html` (base href, redirect script, canonical/OG/Twitter), `public/robots.txt`, `public/sitemap.xml`, `public/CNAME`, `public/site.webmanifest`, `baseHref` in `angular.json`, and the artifact layout in `.github/workflows/deploy.yml` (see AGENTS.md).

## 10. How to extend

- **New page**: create `src/app/pages/<name>/` (standalone component, `OnPush`), add lazy route with `title` and `data.seo` in `app.routes.ts`, add `SeoKey` + `seo` entry, optional `pages.<name>` config block, and add to `navigation.data.ts` if it should appear in the menu.
- **New content field**: extend interface in `wedding.models.ts` → add to `wedding.config.ts` → consume in component → document in README.
- **New image set**: generate WebP widths under `public/images/`, add `buildImage(...)` call, update README source table.
- **New icon**: add name to `IconName` and `@case` in `icon.ts`.
- **New alcohol / menu items**: edit `alcoholCategories` / `menuCategories`; alcohols accept `info`, `description`, `quantity` (number), `image`.
