# Ania & Paweł — strona ślubna

Kompletna, responsywna strona ślubna zbudowana w **Angularze 22** (standalone components, TypeScript, SCSS, Angular Router). Cała treść — teksty, data ślubu, link do albumu, lokalizacje, harmonogram, menu i alkohole — znajduje się w jednym pliku konfiguracyjnym, więc stronę można aktualizować bez zaglądania do kodu komponentów.

Strona jest w pełni statyczna (brak backendu, bazy danych, logowania i formularzy), dzięki czemu można ją opublikować na dowolnym hostingu statycznym.

---

## Spis treści

1. [Co zawiera strona](#co-zawiera-strona)
2. [Wymagania i uruchomienie](#wymagania-i-uruchomienie)
3. [Struktura projektu](#struktura-projektu)
4. [Edycja treści — `wedding.config.ts`](#edycja-treści--weddingconfigts)
5. [Lista rzeczy do uzupełnienia](#lista-rzeczy-do-uzupełnienia)
6. [Wdrożenie na hosting statyczny](#wdrożenie-na-hosting-statyczny)
7. [SEO, wydajność i dostępność](#seo-wydajność-i-dostępność)
8. [Zdjęcia, fonty i licencje](#zdjęcia-fonty-i-licencje)
9. [Rozwiązywanie problemów](#rozwiązywanie-problemów)

---

## Co zawiera strona

| Adres              | Widok         | Zawartość                                                                                                                                                                             |
| ------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | Strona główna | Hero z dużym zdjęciem i imionami, data ślubu, powitanie, sekcja wspólnego albumu Google Drive, blok „Dojazd” (mapa z trasą z kościoła do Hotelu Boss) oraz trzy lokalizacje z kartami |
| `/plan-wesela`     | Plan wesela   | Elegancka, naprzemienna oś czasu z 8 punktami programu (godzina ceremonii 15:00, pozostałe do uzupełnienia)                                                                           |
| `/menu`            | Menu          | 7 kategorii (Przystawki, Obiad, Dania gorące, Zimna płyta, Desery, Tort, Napoje) z eleganckimi miejscami na dania                                                                     |
| `/alkohole`        | Alkohole      | 7 kategorii (Wódki, Wina białe, Wina czerwone, Wina musujące, Whisky, Piwo, Drinki i koktajle) w formie kart                                                                          |
| `/lokalizacje`     | Lokalizacje   | Najpierw blok „Dojazd” — mapa z trasą z kościoła do Hotelu Boss i zakładkami miejsc, a poniżej rozbudowane karty: Kościół Świętego Kazimierza w Pruszkowie, Hotel Boss, Stary Młyn    |
| dowolny inny adres | 404           | Przyjazna strona „Ta ścieżka prowadzi donikąd” z powrotem na stronę główną                                                                                                            |

Wspólne elementy:

- przyklejony nagłówek: na stronie głównej przezroczysty nad zdjęciem, po przewinięciu (i na podstronach) jednolity z rozmyciem tła,
- menu mobilne wysuwane z prawej strony: blokada przewijania, zamykanie klawiszem `Esc` i po kliknięciu linku, pułapka fokusa, atrybuty `aria-expanded` / `aria-modal`,
- stopka z nawigacją i skróconymi informacjami,
- delikatne animacje pojawiania się sekcji (`IntersectionObserver`) respektujące `prefers-reduced-motion`,
- pełne wsparcie klawiatury, widoczny focus, link „Przejdź do treści”.

Czego **nie ma** (zgodnie z założeniami): logowania, bazy danych, panelu administracyjnego, RSVP, formularzy, FAQ, rezerwacji ani własnego uploadu zdjęć. Album zdjęć to link do zewnętrznego folderu Google Drive.

---

## Wymagania i uruchomienie

Do developmentu i budowania potrzebujesz:

- **Node.js 24 LTS** (lub nowszy; projekt tworzony na Node 24.18),
- **npm 11** (lub nowszy).

### Instalacja i tryb developerski

```bash
npm install
npm start
```

Otwórz `http://localhost:4200/`. Zmiany w plikach są przeładowywane automatycznie.

Jeśli port 4200 jest zajęty:

```bash
npm start -- --port 4300
```

### Build produkcyjny

```bash
npm run build
```

Wynik trafia do katalogu:

```text
dist/slub-ani-i-pawla/browser/
```

Zawartość tego katalogu wgrywasz na hosting statyczny (to zwykłe pliki HTML/CSS/JS/WebP). Build produkcyjny możesz podejrzeć lokalnie np. przez `npx http-server dist/slub-ani-i-pawla/browser -p 8080` (pamiętaj wtedy o przekierowaniu SPA — patrz [Wdrożenie](#wdrożenie-na-hosting-statyczny)).

Inne przydatne skrypty:

```bash
npm run watch    # ciągły build w trybie developerskim
npm run ng -- ... # dostęp do Angular CLI
```

---

## Struktura projektu

```text
public/
  fonts/                 fonty WOFF2 (Cormorant Garamond, Manrope) + licencje OFL
  images/                zoptymalizowane zdjęcia WebP (kilka szerokości) + og-cover.jpg
  favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png
  site.webmanifest       manifest PWA
  robots.txt, sitemap.xml
  _redirects             reguła SPA dla Netlify / Cloudflare Pages
  _headers               nagłówki bezpieczeństwa i cache (Netlify / Cloudflare Pages)

src/
  index.html             meta, Open Graph, favicony, preload fontów
  styles.scss            fonty @font-face, zmienne CSS, typografia, przyciski, animacje

  app/
    app.ts               szkielet: skip-link, nagłówek, router-outlet, stopka
    app.config.ts        routing + przywracanie pozycji przewinięcia
    app.routes.ts        trasy: /, /plan-wesela, /menu, /alkohole, /lokalizacje, **

    data/
      wedding.config.ts  ⭐ JEDNO MIEJSCE DO EDYCJI TREŚCI
      navigation.data.ts etykiety i kolejność pozycji w menu
      image-builder.ts   helper buildImage() do responsywnych zdjęć

    models/
      wedding.models.ts  typy danych konfiguracji

    core/
      services/seo.service.ts   tytuł, opis, canonical, Open Graph dla każdej podstrony
      utils/date.util.ts        polskie formatowanie daty ślubu
      utils/map.util.ts         budowa adresów Google Maps (mapa, nawigacja, trasy)

    components/          sekcje funkcjonalne stron
      hero/              ekran powitalny na stronie głównej
      welcome/           sekcja powitalna z kolażem zdjęć
      photo-album/       sekcja albumu Google Drive
      locations/         sekcja lokalizacji na stronie głównej
      wedding-map/       duża mapa z zakładkami: dojazd (trasa) + lokalizacje
      timeline/          oś czasu planu wesela

    pages/               podstrony (ładowane leniwie)
      home/, wedding-plan/, menu/, alcohols/, locations/, not-found/

    shared/
      components/        header, footer, location-card, page-hero, section-title,
                         route-links (trasy między lokalizacjami),
                         icon (własne ikony SVG), botanical-sprig (dekoracje)
      directives/reveal.directive.ts   animacja pojawiania się przy przewijaniu
```

---

## Edycja treści — `wedding.config.ts`

Wszystkie treści edytujesz w pliku:

```text
src/app/data/wedding.config.ts
```

Plik jest obszernie skomentowany. Poniżej najważniejsze pola.

### 1. Dane strony i SEO

```ts
site: {
  name: 'Ania & Paweł',
  siteUrl: 'https://slub-ani-i-pawla.pl',   // używane w canonical i Open Graph
  ogImage: '/images/og-cover.jpg',
},
couple: { firstName: 'Ania', secondName: 'Paweł' },
wedding: {
  date: '2027-04-17T15:00:00',   // data i godzina ślubu (ISO); null → dateFallback
  dateFallback: 'Data ślubu wkrótce',
  city: 'Pruszków',
},
```

- **Data ślubu** jest ustawiona na 17 kwietnia 2027, godzina 15:00 (`wedding.date`). Pojawia się w hero, stopce, menu mobilnym i na planie wesela. Gdy `date` ma wartość `null` (lub jest niepoprawna), wszędzie wyświetla się `dateFallback`. Data w formacie ISO jest formatowana po polsku: „17 kwietnia 2027”.
- Jeśli zmienisz domenę publikacji, zaktualizuj `site.siteUrl` **oraz** adresy w `src/index.html` (canonical, Open Graph), `public/robots.txt` i `public/sitemap.xml` (szczegóły w sekcji [Wdrożenie](#wdrożenie-na-hosting-statyczny)).
- Tytuły i opisy podstron dla wyszukiwarek znajdują się w sekcji `seo` na końcu pliku (obiekt `home`, `plan`, `menu`, `alcohols`, `locations`, `notFound`).

### 2. Hero i powitanie

- `hero.eyebrow`, `hero.ctaLabel`, `hero.scrollLabel` — teksty na ekranie powitalnym.
- `hero.image` / `hero.imageMobile` — zdjęcie na desktop/tablet i osobny kadr na telefon.
- `welcome` — nagłówek, lead, akapity, podpis (`signature`). Domyślny tekst powitalny:

  > Witajcie na naszej weselnej stronie! Cieszymy się, że będziecie z nami w tym wyjątkowym dniu. Przygotowaliśmy tutaj wszystkie najważniejsze informacje, które pomogą Wam wspólnie z nami celebrować ten piękny moment. Nie możemy się doczekać, aż spotkamy się z Wami na parkiecie! Z miłością, Ania i Paweł

  (w konfiguracji jest podzielony na nagłówek `title` + `accent`, `lead`, `paragraphs` i `signature`).

### 3. Album zdjęć (Google Drive)

```ts
photoAlbum: {
  eyebrow: 'Nasz wspólny album',
  title: 'Zobaczmy ten dzień',
  accent: 'Waszymi oczami',
  lead: 'Uwieczniliście jakieś wyjątkowe chwile? Podzielcie się nimi z nami!',
  body: 'Stworzyliśmy wspólny album, do którego możecie dodawać zdjęcia i filmiki z naszego wesela.',
  buttonLabel: 'Dodaj zdjęcia z wesela',
  url: 'https://drive.google.com/drive/folders/TWOJ_ID_FOLDERU', // ← podmień!
  note: 'Otworzy się wspólny folder Google Drive w nowej karcie',
  image: ...,
  secondaryImage: ...,
},
```

Przycisk „Dodaj zdjęcia z wesela” to zwykły link `<a target="_blank" rel="noopener noreferrer">` prowadzący do `url`. Strona nie przyjmuje plików ani nie łączy się z Google API.

Jak zdobyć właściwy link:

1. W Google Drive utwórz folder (np. „Wesele Ania i Paweł — zdjęcia gości”).
2. Kliknij folder prawym przyciskiem → **Udostępnij** → **Udostępnianie ogólne** → ustaw „Każdy, kto ma link” → rola **Edytor** (goście muszą móc dodawać zdjęcia).
3. Skopiuj link — powinien wyglądać jak `https://drive.google.com/drive/folders/1AbC...`.
4. Wklej go w `photoAlbum.url` i przebuduj stronę.

### 4. Lokalizacje

Każda lokalizacja to obiekt w tablicy `locations`:

```ts
{
  id: 'kosciol',
  kind: 'church',                 // 'church' | 'reception' | 'venue'
  eyebrow: 'Ceremonia',
  name: 'Kościół Świętego Kazimierza w Pruszkowie',
  shortName: 'Kościół św. Kazimierza', // krótka nazwa na zakładce mapy
  address: null,                  // np. 'ul. Józefa Ignacego Kraszewskiego 23, 05-803 Pruszków'
  timeLabel: 'Ceremonia',         // null ukrywa wiersz z godziną
  time: '15:00',                  // null → „godzina wkrótce”
  details: null,                  // dowolny opis; null → placeholder
  image: ...,
  mapQuery: 'Kościół Świętego Kazimierza w Pruszkowie', // zapytanie do Google Maps
  ctaLabel: 'Nawiguj do kościoła',
  websiteUrl: null,               // np. 'https://www.hotelboss.pl/'; null ukrywa link
  websiteLabel: null,             // np. 'Strona Hotelu Boss'; null → „Strona internetowa”
  photoNote: 'Fot. Marcin Ziółkowski · CC BY-SA 4.0', // podpis na zdjęciu; null go ukrywa
},
```

- **Adres** (`address`): gdy `null`, w karcie i na mapie pojawia się „Adres podamy wkrótce”. Gdy go uzupełnisz, stanie się on także zapytaniem do mapy (ma pierwszeństwo przed `mapQuery`) i zniknie oznaczenie „wkrótce”. Dla Hotelu Boss oraz Starego Młyna ustawiono `ul. Żwanowiecka 20, 04-849 Warszawa` — Stary Młyn znajduje się po drugiej stronie ulicy od Hotelu Boss (adres obowiązuje więc salę przyjęć i Stary Młyn). Kościół nadal ma `null`.
- **Godzina** (`time`): dla kościoła ustawiono `15:00` (ceremonia). Gdy wartość to `null`, pojawia się „godzina wkrótce” (dla lokalizacji z ustawionym `timeLabel`).
- **Strona miejsca** (`websiteUrl`, `websiteLabel`): opcjonalny link otwierany w nowej karcie, widoczny pod przyciskami na karcie lokalizacji oraz w panelu dużej mapy. Hotel Boss ma ustawione `https://www.hotelboss.pl/` z etykietą „Strona Hotelu Boss”. Dla pozostałych lokalizacji wartość to `null`, więc link się nie pojawia.
- **Zdjęcie i podpis** (`photoNote`): plakietka w rogu zdjęcia. Kościół ma atrybucję zdjęcia z Wikimedia Commons („Fot. Marcin Ziółkowski · CC BY-SA 4.0”), a Hotel Boss i Stary Młyn mają zdjęcia bez podpisu (`null`) — szczegóły w sekcji [Zdjęcia, fonty i licencje](#zdjęcia-fonty-i-licencje). Po podmianie zdjęcia na własne ustaw pole na `null`.
- **Informacje** (`details`): dla Starego Młyna ustawiono „Stary Młyn znajduje się po drugiej stronie ulicy od Hotelu Boss.”. Dla Hotelu Boss `null` pokazuje neutralny placeholder („Informacje o przyjęciu pojawią się wkrótce.”). Dla kościoła (`kind: 'church'`) wiersz opisu jest ukryty, dopóki go nie ustawisz.
- **Mapa**: nie używamy ręcznie wpisanych współrzędnych. Mapa i przycisk nawigacji korzystają z zapytania tekstowego kierowanego do Google Maps (`mapQuery` lub pełny adres, jeśli podany). Dzięki temu nic nie trzeba liczyć — wystarczy poprawna nazwa/adres. Po uzupełnieniu adresu mapa będzie wskazywać dokładny punkt.
- Trzy karty lokalizacji wyświetlają się na stronie głównej (sekcja `homeLocations` + `locations`) i na podstronie `/lokalizacje` (szerszy, naprzemienny układ).

### 5. Trasy między lokalizacjami

Tablica `routes` definiuje proponowane trasy dojazdu (np. z kościoła na salę). Wyświetlają się one nad mapą w bloku „Dojazd” — na stronie głównej oraz na podstronie `/lokalizacje` — a cały blok (trasa + mapa) znajduje się **nad kartami lokalizacji**.

Pierwsza trasa z tablicy jest domyślną zakładką dużej mapy („Dojazd”): osadzona mapa Google od razu rysuje **trasę samochodową** między punktem startowym i docelowym (z czasem przejazdu i dystansem), a panel obok pokazuje skąd/dokąd i przycisk „Wyznacz trasę”. Pozostałe zakładki (1, 2, 3) przełączają mapę na pojedyncze lokalizacje.

```ts
routes: [
  {
    id: 'kosciol-hotel-boss',
    label: 'Przejazd z ceremonii na przyjęcie',
    originId: 'kosciol',          // id lokalizacji początkowej (z tablicy locations)
    destinationId: 'hotel-boss',  // id lokalizacji docelowej (z tablicy locations)
  },
],
```

- Przycisk „Wyznacz trasę” otwiera Google Maps w nowej karcie z ustawionym punktem startowym i docelowym (adres lokalizacji, jeśli podany, w przeciwnym razie `mapQuery`) oraz trybem jazdy samochodem (`travelmode=driving`). Osadzona mapa trasy również wymusza tryb samochodowy (`dirflg=d`).
- Możesz dodać kolejne trasy (nowy unikalny `id`) lub usunąć wpis — wystarczy, że `originId` i `destinationId` odpowiadają wpisom w `locations`.

### 6. Plan wesela (harmonogram)

Tablica `schedule` zawiera punkty dnia:

```ts
{
  id: 'ceremonia',
  time: '15:00',                // null → „Godzina wkrótce”
  title: 'Ceremonia ślubna',
  description: 'Wymiana przysiąg i obrączek w kościele.', // opcjonalnie: null
  icon: 'rings',                // rings | car | sparkles | dinner | heart | music | cake | crown
},
```

Dostępne ikony: `rings`, `car`, `sparkles`, `dinner`, `heart`, `music`, `cake`, `crown`. Możesz dodawać kolejne punkty (nowy unikalny `id`) lub usuwać istniejące. Kolejność na osi czasu odpowiada kolejności w tablicy.

### 6. Menu

Tablica `menuCategories` — 7 kategorii. Każda ma `items: []`. Dodawanie dania:

```ts
{
  id: 'przystawki',
  name: 'Przystawki',
  note: 'Na start — gdy wszyscy zajmą miejsca przy stołach.',
  items: [
    {
      name: 'Tatar z polędwicy wołowej',
      description: 'Z kaparami, musztardą i żółtkiem przepiórczym.', // opcjonalnie
      image: null, // opcjonalnie: buildImage('nazwa-pliku', [144, 288], 288, 288, 'Opis zdjęcia', '72px')
    },
  ],
},
```

Gdy `items` jest puste, wyświetla się elegancki placeholder z tekstem `pages.menu.emptyMessage` („Szczegóły tej części menu pojawią się wkrótce.”). Możesz też edytować nazwy kategorii, ich kolejność oraz `note` (krótki opis pod nazwą).

### 7. Alkohole

Tablica `alcoholCategories` — 7 kategorii z polem `icon` (`bottle`, `wine`, `red-wine`, `sparkling`, `whisky`, `beer`, `cocktail`). Pozycje dodajesz tak samo jak w menu:

```ts
{
  id: 'wina-biale',
  name: 'Wina białe',
  note: 'Lekkie i orzeźwiające.',
  icon: 'wine',
  items: [
    {
      name: 'Nazwa wina',
      description: 'Opcjonalny opis, np. rocznik i region.',
      image: null,
    },
  ],
},
```

Pusta tablica `items` pokazuje placeholder `pages.alcohols.emptyMessage` („Karta tej kategorii pojawi się wkrótce.”).

### 8. Zdjęcia i obrazek do social media

Zdjęcia leżą w `public/images/` jako WebP w kilku szerokościach (dla różnych ekranów). W konfiguracji opisuje je helper `buildImage(...)` z `src/app/data/image-builder.ts`:

```ts
buildImage(
  'nazwa', // pliki: /images/nazwa-{szerokość}.webp
  [560, 900, 1200], // dostępne szerokości plików
  1200, // szerokość referencyjna (atrybut width)
  1501, // wysokość referencyjna (atrybut height)
  'Opis alternatywny', // alt — ważny dla dostępności i SEO
  '(max-width: 991px) 86vw, 42vw', // sizes
  '50% 40%', // opcjonalnie: object-position
);
```

Aby podmienić zdjęcie: przygotuj pliki WebP w kilku szerokościach, wrzuć do `public/images/` i zaktualizuj odpowiednie pole w `wedding.config.ts` (nazwę, szerokości, wymiary, `alt`). Dla lokalizacji ustaw też `photoNote: null`, aby ukryć plakietkę z podpisem lub atrybucją. Wyjątek: zdjęcie kościoła z Wikimedia Commons ma licencję CC BY-SA 4.0 — dopóki go nie podmienisz, zachowaj atrybucję (albo zastąp je własną fotografią i wtedy usuń podpis).

Obrazek `public/images/og-cover.jpg` (1200×630) to podgląd strony w mediach społecznościowych. Możesz go podmienić na własną grafikę (zachowaj proporcje 1200×630).

### 9. Nawigacja

Pozycje menu (etykiety, kolejność, numery `01`–`05`) znajdują się w `src/app/data/navigation.data.ts`. Trasy zdefiniowane są w `src/app/app.routes.ts` — jeśli dodasz nową podstronę, pamiętaj o dodaniu jej do obu plików oraz (opcjonalnie) do `seo` w konfiguracji.

---

## Lista rzeczy do uzupełnienia

Część danych jest już uzupełniona (data i godzina ślubu, godzina ceremonii, adres i strona Hotelu Boss, trasa z kościoła do Hotelu Boss, zdjęcia kościoła, Hotelu Boss i Starego Młyna). Przed publikacją uzupełnij lub potwierdź:

- [ ] **Data ślubu** — ustawiona: 17 kwietnia 2027, godzina 15:00 (`wedding.date: '2027-04-17T15:00:00'`). Zmień, jeśli termin się przesunie.
- [ ] **Link do albumu Google Drive** — `photoAlbum.url` (obecnie `.../TWOJ_ID_FOLDERU`); upewnij się, że uprawnienia to „Każdy z linkiem może edytować”.
- [ ] **Adresy lokalizacji** — Hotel Boss i Stary Młyn mają ustawiony `ul. Żwanowiecka 20, 04-849 Warszawa` (Stary Młyn jest po drugiej stronie ulicy); uzupełnij `address` dla kościoła (obecnie `null` → „Adres podamy wkrótce”).
- [ ] **Godziny** — ceremonia ma ustawione `15:00`; uzupełnij godzinę przyjęcia (`locations` dla Hotelu Boss) oraz godziny pozostałych punktów `schedule` (obecnie `null` → „Godzina wkrótce” / „godzina wkrótce”).
- [ ] **Informacje o przyjęciu** — `details` dla Hotelu Boss (obecnie placeholder); Stary Młyn ma już krótką notkę o położeniu po drugiej stronie ulicy.
- [ ] **Opisy punktów planu** — przykładowe, krótkie opisy w `schedule`; dostosuj do rzeczywistego przebiegu dnia.
- [ ] **Dania w menu** — dodaj pozycje do `items` w `menuCategories` (obecnie puste tablice).
- [ ] **Alkohole** — dodaj pozycje do `items` w `alcoholCategories` (obecnie puste tablice).
- [ ] **Zdjęcia** — powitanie i sekcja wspólnego albumu: prywatne zdjęcia Ani i Pawła; kościół: Wikimedia Commons (Marcin Ziółkowski, CC BY-SA 4.0, z widoczną atrybucją); Hotel Boss i Stary Młyn: zdjęcia z materiałów hotelu (szczegóły i źródła w sekcji [Zdjęcia, fonty i licencje](#zdjęcia-fonty-i-licencje)); pozostałe (hero, obrączki, zimne ognie, nagłówki podstron, `og-cover.jpg`) to materiały poglądowe z Unsplash. Przed publikacją warto podmienić pozostałe zdjęcia poglądowe i ustalić prawa do zdjęć hotelu (albo zastąpić je własnymi). Przy kościele usuń `photoNote` dopiero po podmianie zdjęcia.
- [ ] **Domena** — jeśli publikujesz pod innym adresem niż `https://slub-ani-i-pawla.pl`, zaktualizuj `site.siteUrl`, `src/index.html`, `public/robots.txt`, `public/sitemap.xml` i `public/images/og-cover.jpg` (jeśli chcesz własny podgląd).
- [ ] **Teksty** — przejrzyj `welcome`, `photoAlbum`, `pages.*`, `homeLocations`, opis hero, SEO i stopkę, czy odpowiadają Waszemu stylowi.

> Wskazówka: pola `null` są celowe. Interfejs sam wyświetla wtedy eleganckie komunikaty („Adres podamy wkrótce” itd.) — nie trzeba nic dopisywać „na sztywno” w komponentach.

---

## Wdrożenie na hosting statyczny

### 1. Zbuduj projekt

```bash
npm ci
npm run build
```

Do publikacji trafia zawartość `dist/slub-ani-i-pawla/browser/`.

### 2. Routing SPA (ważne!)

Strona używa routingu po stronie klienta i „czystych” adresów (`/plan-wesela`, `/menu`, `/alkohole`, `/lokalizacje`). Hosting musi dla nieistniejących plików zwracać `index.html` (kod 200), inaczej odświeżenie podstrony da 404.

#### Netlify / Cloudflare Pages

W katalogu `public/` są już gotowe pliki:

- `_redirects` → `/*  /index.html  200`
- `_headers` → nagłówki bezpieczeństwa i cache

Podczas builda są kopiowane do `dist/.../browser/`, więc wystarczy:

- **Netlify:** połącz repozytorium lub przeciągnij katalog `dist/slub-ani-i-pawla/browser` w zakładce Deploys. Build command: `npm run build`, publish directory: `dist/slub-ani-i-pawla/browser`.
- **Cloudflare Pages:** build command `npm run build`, output directory `dist/slub-ani-i-pawla/browser`.
- **Vercel:** framework preset „Angular”, output directory `dist/slub-ani-i-pawla/browser`; w `vercel.json` dodaj rewrite `{ "source": "/(.*)", "destination": "/index.html" }` (Vercel nie czyta `_redirects`).

#### Apache (np. klasyczny hosting współdzielony)

Wgraj zawartość `dist/slub-ani-i-pawla/browser/` do katalogu domeny i dodaj plik `.htaccess`:

```apache
Options -MultiViews
RewriteEngine On
RewriteBase /

# Istniejące pliki i katalogi serwuj bezpośrednio
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Wszystko inne → index.html (routing Angulara)
RewriteRule ^ index.html [L]
```

#### Nginx

```nginx
server {
  listen 80;
  server_name slub-ani-i-pawla.pl;
  root /var/www/slub-ani-i-pawla/browser;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location ~* \.(?:js|css|woff2|webp|jpg|png|svg|ico)$ {
    expires 30d;
    add_header Cache-Control "public";
  }
}
```

#### GitHub Pages

GitHub Pages nie obsługuje przekierowań SPA w prosty sposób — skopiuj `index.html` jako `404.html` w katalogu publikacji (`cp dist/slub-ani-i-pawla/browser/index.html dist/slub-ani-i-pawla/browser/404.html`). Pamiętaj też, że projekt w podkatalogu (`https://użytkownik.github.io/slub-ani-i-pawla/`) wymaga zmiany `base href` (patrz niżej).

### 3. Domena, HTTPS i publikacja w podkatalogu

- Docelowa domena: **`https://slub-ani-i-pawla.pl`** (taka wartość jest w `site.siteUrl`, `index.html`, `sitemap.xml`, `robots.txt`). Po podpięciu domeny włącz darmowy certyfikat **HTTPS** (Let's Encrypt lub HTTPS oferowany przez Netlify/Cloudflare) i wymuś przekierowanie z `http://` oraz z `www` na wersję `https://slub-ani-i-pawla.pl`.
- Jeśli strona ma działać pod **podkatalogiem** (np. `https://example.com/slub-ani-i-pawla/`), zbuduj ją z innym `base href`:

  ```bash
  npm run build -- --base-href /slub-ani-i-pawla/
  ```

  a w konfiguracji ustaw `siteUrl` na pełny adres z podkatalogiem. Ścieżki obrazów w `wedding.config.ts` zaczynają się od `/images/...` — przy publikacji w podkatalogu zmień je na względne (`images/...`) lub uwzględnij prefiks. Najprościej jednak opublikować stronę w katalogu głównym domeny — wtedy niczego nie trzeba zmieniać.

### 4. Po wdrożeniu

- Sprawdź w DevTools, czy wszystkie podstrony ładują się po odświeżeniu (F5).
- Sprawdź, czy link do albumu Google Drive otwiera się w nowej karcie i pozwala dodać plik.
- Przetestuj mapę i przyciski „Nawiguj…” na telefonie.
- Wyślij sobie link w Messengerze/WhatsApp, aby zobaczyć podgląd Open Graph (`og-cover.jpg`). Pamiętaj, że serwisy społecznościowe cache'ują podgląd — po zmianie grafiki może minąć chwila lub użyj debugera Facebooka.
- Opcjonalnie dodaj stronę do Google Search Console i zgłoś `sitemap.xml`.

---

## SEO, wydajność i dostępność

**SEO**

- `lang="pl"`, unikalny `title` i `meta description` dla każdej podstrony (aktualizowane przez `SeoService` na podstawie `seo` w konfiguracji),
- `canonical`, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:locale`) i Twitter Card,
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicony (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, ikony 192/512),
- semantyczne nagłówki (`h1` → `h2` → `h3`), opisowe teksty alternatywne, `aria-label` w nawigacjach i mapach, `aria-current="page"`.

**Wydajność**

- wszystkie zdjęcia lokalnie w WebP z `srcset`/`sizes` (hero dodatkowo z osobnym kadrem mobilnym i `fetchpriority="high"`),
- zdjęcia poza pierwszym ekranem i iframy map mają `loading="lazy"`,
- fonty self-hosted (WOFF2, `font-display: swap`, preload kluczowych plików), bez requestów do Google Fonts,
- podstrony ładowane leniwie (code splitting), style komponentów są niewielkie,
- animacje oparte na `transform`/`opacity`, respektują `prefers-reduced-motion`.

**Dostępność**

- kontrasty tekstu zgodne z WCAG AA (docelowo),
- widoczny focus (`:focus-visible`), link „Przejdź do treści”,
- menu mobilne: `role="dialog"`, `aria-modal`, `aria-expanded`, pułapka fokusa, zamykanie `Esc`, przywracanie fokusa na przycisk,
- zakładki mapy: wzorzec `tablist`/`tab`/`tabpanel` ze sterowaniem strzałkami, `Home`/`End`,
- przyciski i linki mają min. 44–52 px wysokości (duże cele dotykowe).

---

## Zdjęcia, fonty i licencje

### Zdjęcia (Ania i Paweł, Unsplash, Wikimedia Commons i materiały Hotelu Boss)

Zdjęcia w `public/images/` pochodzą z kilku źródeł:

1. **Materiały poglądowe z Unsplash** — pobrane i przekonwertowane do WebP. Nie przedstawiają Ani i Pawła ani rzeczywistych miejsc wesela — przed publikacją podmień je na własne (lub inne zdjęcia zgodne z licencją Unsplash).

| Pliki w `public/images/`                          | Źródło (Unsplash, ID zdjęcia)      |
| ------------------------------------------------- | ---------------------------------- |
| `hero-desktop-*`, `hero-mobile-*`, `og-cover.jpg` | `photo-1519741497674-611481863552` |
| `welcome-rings-*`                                 | `photo-1606800052052-a08af7148866` |
| `album-sparklers-*`                               | `photo-1768611873658-5f041a413341` |
| `header-plan-*`                                   | `photo-1529636798458-92182e662485` |
| `header-menu-*`                                   | `photo-1773005695304-97e7dbf5ff15` |
| `header-alcohols-*`                               | `photo-1770135005669-0094609c733e` |
| `header-locations-*`                              | `photo-1520854221256-17451cc331bf` |

Pełny adres źródła każdego zdjęcia to `https://images.unsplash.com/photo-{ID}`. Licencja Unsplash pozwala na darmowe używanie zdjęć (również komercyjne) bez obowiązku podawania autora; szczegóły: [unsplash.com/license](https://unsplash.com/license).

2. **Zdjęcia Ani i Pawła (prywatne)** — kadry z prywatnego archiwum Pary Młodej, przycięte do proporcji 4:5 i zapisane jako WebP:

| Pliki w `public/images/` | Gdzie widać                                      | Szerokości        |
| ------------------------ | ------------------------------------------------ | ----------------- |
| `welcome-couple-*`       | sekcja powitania („Witajcie na naszej stronie!”) | 560, 900, 1200 px |
| `album-confetti-*`       | sekcja wspólnego albumu (prośba o zdjęcia)       | 560, 900, 1100 px |

Nazwy plików (`welcome-couple`, `album-confetti`) zostały z pierwotnych zdjęć poglądowych — można je podmienić w `wedding.config.ts` (wystarczy zmienić nazwę i wymiary w `buildImage`).

3. **Zdjęcia miejsc (Hotel Boss, Stary Młyn)** — rzeczywiste zdjęcia pobrane z materiałów promocyjnych hotelu:

| Pliki w `public/images/` | Skąd pobrano                                                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `location-hotel-*`       | `https://boss-hotel-warsaw.booked.com.pl/data/Photos/OriginalPhoto/12782/1278266/1278266506/Hotel-Boss-Warsaw-Exterior.JPEG` (Booked / strona hotelu) |
| `location-mill-*`        | `https://wa-uploads.profitroom.com/hotelbosswarszawa/960x960/17758210920128_.img1254.webp` (strona hotelu)                                            |

Oba pliki zostały przycięte do proporcji 4:3, przeskalowane do szerokości 520, 840 i 1100 px oraz zapisane w formacie WebP. Są to zdjęcia promocyjne hotelu, a nie materiały na wolnej licencji — przed publikacją warto potwierdzić zgodę hotelu na ich użycie albo zastąpić je własnymi fotografiami (wtedy `photoNote` pozostaje `null`).

### Zdjęcie kościoła (Wikimedia Commons)

Zdjęcie `location-church-*` (karta kościoła na stronie głównej i podstronie `/lokalizacje`) przedstawia rzeczywisty Kościół Świętego Kazimierza w Pruszkowie i pochodzi z Wikimedia Commons:

- **Autor:** Marcin Ziółkowski,
- **Źródło:** [File:Parafia św. Kazimierza w Pruszkowie.jpg](https://commons.wikimedia.org/wiki/File:Parafia_%C5%9Bw._Kazimierza_w_Pruszkowie.jpg),
- **Licencja:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pl),
- **Zmiany:** kadr przycięty do proporcji 4:3, przeskalowany do szerokości 520, 840 i 1100 px oraz zapisany w formacie WebP.

Pliki `location-church-*` są utworami zależnymi i również podlegają licencji CC BY-SA 4.0. Atrybucja jest widoczna na karcie lokalizacji jako plakietka `photoNote` („Fot. Marcin Ziółkowski · CC BY-SA 4.0”). Jeśli podmienisz zdjęcie na własne, ustaw `photoNote: null`.

Ikony SVG (w `src/app/shared/components/icon/icon.ts`), favicony, ikony PWA oraz dekoracyjne gałązki oliwne zostały narysowane specjalnie na potrzeby tego projektu.

### Fonty

- **Cormorant Garamond** — nagłówki i akcenty (waga 300–700, także kursywa) — SIL Open Font License 1.1,
- **Manrope** — teksty (waga 200–800) — SIL Open Font License 1.1.

Pliki WOFF2 znajdują się w `public/fonts/` razem z licencjami: `OFL-CormorantGaramond.txt` i `OFL-Manrope.txt`. Fonty są hostowane lokalnie — strona nie łączy się z serwerami Google.

---

## Rozwiązywanie problemów

**Mapy są puste / szare.**
Mapy są osadzane przez `iframe` z `https://www.google.com/maps?...&output=embed`. Jeśli widzisz puste pola, sprawdź:

1. czy przeglądarka lub rozszerzenie (np. blokery skryptów, tryb prywatny z zaostrzonymi regulami) nie blokuje `google.com` / `maps.gstatic.com`,
2. czy hosting nie nałożył zbyt restrykcyjnej polityki `Content-Security-Policy` (iframe musi móc ładować `https://www.google.com`),
3. czy w sieci firmowej/szkolnej Google Maps nie jest zablokowane — wtedy mapa się nie załaduje, ale przyciski „Nawiguj…” nadal działają (otwierają Google Maps w nowej karcie).

**Google Maps pokazuje „nie znaleziono”.**
Zapytanie do mapy pochodzi z `address` (jeśli podany) lub `mapQuery`. Użyj pełnej, jednoznacznej nazwy i adresu (np. z Google Maps), aby uniknąć np. wielu miejsc o nazwie „Stary Młyn”.

**Port 4200 jest zajęty.**
Uruchom `npm start -- --port 4300`.

**Odświeżenie podstrony daje 404 po wdrożeniu.**
Brakuje przekierowania SPA na hostingu — wróć do sekcji [Routing SPA](#2-routing-spa-ważne).

**Zdjęcia się nie zmieniły po podmianie.**
Upewnij się, że nazwa pliku w `public/images/` dokładnie odpowiada nazwie w `buildImage(...)`, a przeglądarka nie trzyma starej wersji z cache (odśwież z pominięciem cache lub przebuduj projekt).

**Chcę zmienić kolorystykę lub typografię.**
Paleta i rozmiary znajdują się w zmiennych CSS na górze `src/styles.scss` (`:root`), a style poszczególnych sekcji — w plikach `.scss` obok komponentów.

---

Stworzone z miłością dla Ani i Pawła. 💛
