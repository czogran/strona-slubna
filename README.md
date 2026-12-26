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

| Adres              | Widok         | Zawartość                                                                                                                                                                                                       |
| ------------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | Strona główna | Hero z dużym zdjęciem i imionami, data ślubu, powitanie, sekcja wspólnego albumu zdjęć (na razie placeholder bez linku), blok „Dojazd” (mapa z trasą z kościoła do Hotelu Boss) oraz trzy lokalizacje z kartami |
| `/plan-wesela`     | Plan wesela   | Elegancka, naprzemienna oś czasu z 8 punktami programu (godzina ceremonii 15:00, pozostałe do uzupełnienia)                                                                                                     |
| `/menu`            | Menu          | 7 kategorii (Przystawki, Obiad, Dania gorące, Zimna płyta, Desery, Tort, Napoje) z eleganckimi miejscami na dania                                                                                               |
| `/alkohole`        | Alkohole      | Tabela alkoholi w 6 kategoriach (Wódki, Wódki smakowe, Whisky, Wina, Piwo, Inne) — zdjęcie, nazwa i liczba butelek                                                                                              |
| `/fotobudka`       | Fotobudka     | Prosta strona-placeholder („Fotobudka wkrótce”) — treść do uzupełnienia w konfiguracji                                                                                                                          |
| `/lokalizacje`     | Lokalizacje   | Najpierw blok „Dojazd” — mapa z trasą z kościoła do Hotelu Boss i zakładkami miejsc, a poniżej rozbudowane karty: Kościół Świętego Kazimierza w Pruszkowie, Hotel Boss, Stary Młyn                              |
| dowolny inny adres | 404           | Przyjazna strona „Ta ścieżka prowadzi donikąd” z powrotem na stronę główną                                                                                                                                      |

Wspólne elementy:

- przyklejony nagłówek: na stronie głównej przezroczysty nad zdjęciem, po przewinięciu (i na podstronach) jednolity z rozmyciem tła,
- menu mobilne wysuwane z prawej strony: blokada przewijania, zamykanie klawiszem `Esc` i po kliknięciu linku, pułapka fokusa, atrybuty `aria-expanded` / `aria-modal`,
- stopka z nawigacją i skróconymi informacjami,
- delikatne animacje pojawiania się sekcji (`IntersectionObserver`) respektujące `prefers-reduced-motion`,
- pełne wsparcie klawiatury, widoczny focus, link „Przejdź do treści”.

Czego **nie ma** (zgodnie z założeniami): logowania, bazy danych, panelu administracyjnego, RSVP, formularzy, FAQ, rezerwacji ani własnego uploadu zdjęć. Album zdjęć jest na razie placeholderem; po ustawieniu `photoAlbum.url` pokazuje link do zewnętrznego folderu Google Drive.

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

Otwórz `http://localhost:4200/slub-ani-i-pawla/`. Strona ma domyślną ścieżkę `/slub-ani-i-pawla/` jako pierwszy człon adresu (`baseHref` w `angular.json` oraz `<base href>` w `src/index.html`). Zmiany w plikach są przeładowywane automatycznie.

Jeśli port 4200 jest zajęty:

```bash
npm start -- --port 4300
# adres: http://localhost:4300/slub-ani-i-pawla/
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
  videos/                tło wideo nagłówka /plan-wesela (MP4 + postery; wersja na telefon)
  favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png
  site.webmanifest       manifest PWA
  robots.txt, sitemap.xml
  _redirects             reguła SPA dla Netlify / Cloudflare Pages
  _headers               nagłówki bezpieczeństwa i cache (Netlify / Cloudflare Pages)

src/
  index.html             <base href>, meta, Open Graph, favicony, preload fontów, reguły @font-face
  styles.scss            zmienne CSS, typografia, przyciski, animacje

  app/
    app.ts               szkielet: skip-link, nagłówek, router-outlet, stopka
    app.config.ts        routing + przywracanie pozycji przewinięcia
    app.routes.ts        trasy: /, /plan-wesela, /menu, /alkohole, /fotobudka, /lokalizacje, **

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
  siteUrl: 'https://pawel-rawicki.pl',   // używane w canonical i Open Graph
  ogImage: '/images/og-cover.jpg',
},
couple: { firstName: 'Ania', secondName: 'Paweł' },
wedding: {
  date: '2027-04-17T15:00:00',   // data i godzina ślubu (ISO); null → dateFallback
  dateFallback: 'Data ślubu wkrótce',
  city: 'Pruszków',
},
```

- **Data ślubu** jest ustawiona na 17 kwietnia 2027, godzina 15:00 (`wedding.date`). Pojawia się w hero, stopce, menu mobilnym, na planie wesela oraz w opisach SEO. Gdy `date` ma wartość `null` (lub jest niepoprawna), wszędzie wyświetla się `dateFallback`. Data w formacie ISO z godziną jest formatowana po polsku razem z godziną: „17 kwietnia 2027, godz. 15:00” (gdy w dacie nie ma godziny, wyświetla się sama data, np. „17 kwietnia 2027”).
- Jeśli zmienisz domenę publikacji, zaktualizuj `site.siteUrl` **oraz** adresy w `src/index.html` (canonical, Open Graph), `public/robots.txt` i `public/sitemap.xml` (szczegóły w sekcji [Wdrożenie](#wdrożenie-na-hosting-statyczny)).
- Tytuły i opisy podstron dla wyszukiwarek znajdują się w sekcji `seo` na końcu pliku (obiekt `home`, `plan`, `menu`, `alcohols`, `locations`, `notFound`).

### 2. Hero i powitanie

- `hero.eyebrow`, `hero.ctaLabel`, `hero.scrollLabel` — teksty na ekranie powitalnym.
- `hero.image` / `hero.imageMobile` — zdjęcie na desktop/tablet i osobny kadr na telefon.
- `pages.*.hero.image` / `pages.*.hero.imageMobile` — zdjęcie w tle nagłówka podstrony (`imageMobile` jest opcjonalne — używane do 767 px, np. w `/menu`, `/alkohole` i `/lokalizacje`).
- `pages.plan.hero.video` — opcjonalne tło wideo nagłówka (wyciszone MP4 w pętli, `poster`, osobny kadr pionowy `srcMobile` na telefon). Zdjęcie `image` zostaje jako fallback przy `prefers-reduced-motion`. Pliki leżą w `public/videos/`.
- `welcome` — nagłówek, lead, akapity, podpis (`signature`). Domyślny tekst powitalny:

  > Cześć, miło Was tutaj widzieć! Bardzo się cieszymy, że spędzicie ten dzień razem z nami. Na tej stronie znajdziecie najważniejsze informacje o naszym ślubie i weselu — plan dnia, menu, alkohole, lokalizacje i wspólny album zdjęć. Nie możemy się doczekać, aż się spotkamy z Wami! Ania i Paweł

  (w konfiguracji jest podzielony na nagłówek `title` + `accent`, `lead`, `paragraphs` i `signature`).

### 3. Album zdjęć (Google Drive)

```ts
photoAlbum: {
  eyebrow: 'Nasz wspólny album',
  title: 'Ten dzień w',
  accent: 'Waszych zdjęciach',
  lead: 'Uwieczniliście jakieś wyjątkowe chwile? Podzielcie się nimi z nami!',
  body: 'Stworzyliśmy wspólny album, do którego możecie dodawać zdjęcia i filmiki z naszego wesela.',
  buttonLabel: 'Dodaj zdjęcia z wesela',
  url: null, // na razie placeholder — wklej tu link, aby pokazać przycisk
  placeholder: 'Link do albumu pojawi się wkrótce',
  note: 'Otworzy się wspólny folder Google Drive w nowej karcie',
  image: ...,
  secondaryImage: ...,
},
```

Gdy `url` ma wartość `null`, zamiast przycisku wyświetla się placeholder z tekstem `placeholder`. Po ustawieniu linku pojawia się przycisk „Dodaj zdjęcia z wesela” jako zwykły link `<a target="_blank" rel="noopener noreferrer">` prowadzący do `url`. Strona nie przyjmuje plików ani nie łączy się z Google API.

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
  eyebrow: 'Msza',                // krótka etykieta nad nazwą (Msza / Parking & nocleg / Przyjęcie)
  name: 'Kościół Świętego Kazimierza w Pruszkowie',
  shortName: 'Kościół św. Kazimierza', // krótka nazwa na zakładce mapy
  address: 'ul. Józefa Ignacego Kraszewskiego 23, Pruszków',
  timeLabel: 'Msza',              // null ukrywa wiersz z godziną
  time: '15:00',                  // null → „godzina wkrótce”
  details: null,                  // opcjonalny opis; null ukrywa opis
  image: ...,
  mapQuery: 'Kościół Świętego Kazimierza w Pruszkowie', // zapytanie do Google Maps
  ctaLabel: 'Nawiguj do kościoła',
  websiteUrl: null,               // np. 'https://www.hotelboss.pl/'; null ukrywa link
  websiteLabel: null,             // np. 'Strona Hotelu Boss'; null → „Strona internetowa”
  photoNote: 'Fot. Marcin Ziółkowski · CC BY-SA 4.0', // podpis na zdjęciu; null go ukrywa
},
```

- **Etykiety miejsc:** kościół — „Msza”, Hotel Boss — „Parking & nocleg”, Stary Młyn — „Przyjęcie”.
- **Adres** (`address`): gdy `null`, w karcie i na mapie pojawia się „Adres podamy wkrótce”. Gdy go uzupełnisz, stanie się on także zapytaniem do mapy (ma pierwszeństwo przed `mapQuery`). Ustawione adresy: kościół `ul. Józefa Ignacego Kraszewskiego 23, Pruszków`, Hotel Boss i Stary Młyn `ul. Żwanowiecka 20, 04-849 Warszawa` (Stary Młyn jest po drugiej stronie ulicy od Hotelu).
- **Godzina** (`time`): msza w kościele — `15:00`, przyjęcie (Stary Młyn) — `17:00`. Hotel Boss nie ma wiersza godziny (`timeLabel: null`). Gdy `time` to `null` przy ustawionym `timeLabel`, pojawia się „godzina wkrótce”.
- **Strona miejsca** (`websiteUrl`, `websiteLabel`): opcjonalny link otwierany w nowej karcie, widoczny **pod adresem** na karcie lokalizacji oraz pod adresem w panelu dużej mapy. Hotel Boss ma ustawione `https://www.hotelboss.pl/` z etykietą „Strona Hotelu Boss”. Dla pozostałych lokalizacji wartość to `null`, więc link się nie pojawia.
- **Zdjęcie i podpis** (`photoNote`): plakietka w rogu zdjęcia. Kościół ma atrybucję zdjęcia z Wikimedia Commons („Fot. Marcin Ziółkowski · CC BY-SA 4.0”), a Hotel Boss i Stary Młyn mają zdjęcia bez podpisu (`null`) — szczegóły w sekcji [Zdjęcia, fonty i licencje](#zdjęcia-fonty-i-licencje). Po podmianie zdjęcia na własne ustaw pole na `null`.
- **Informacje** (`details`): opcjonalny opis pod adresem. Gdy `null`, opis w ogóle się nie wyświetla (bez placeholdera). Stary Młyn ma notkę „Stary Młyn znajduje się po drugiej stronie ulicy od Hotelu Boss.”.
- **Mapa**: nie używamy ręcznie wpisanych współrzędnych. Mapa i przycisk nawigacji korzystają z zapytania tekstowego kierowanego do Google Maps (`mapQuery` lub pełny adres, jeśli podany). Dzięki temu nic nie trzeba liczyć — wystarczy poprawna nazwa/adres. Po uzupełnieniu adresu mapa będzie wskazywać dokładny punkt.
- Trzy karty lokalizacji wyświetlają się na stronie głównej (sekcja `locations`, pod blokiem „Dojazd”) i na podstronie `/lokalizacje` (szerszy, naprzemienny układ).

### 5. Trasy między lokalizacjami

Tablica `routes` definiuje proponowane trasy dojazdu (np. z kościoła na salę). Wyświetlają się one nad mapą w bloku „Dojazd” — na stronie głównej oraz na podstronie `/lokalizacje` — a cały blok (trasa + mapa) znajduje się **nad kartami lokalizacji**.

Pierwsza trasa z tablicy jest domyślną zakładką dużej mapy („Dojazd”): osadzona mapa Google od razu rysuje **trasę samochodową** między punktem startowym i docelowym (z czasem przejazdu i dystansem), a panel obok pokazuje skąd/dokąd i przycisk „Wyznacz trasę”. Pozostałe zakładki (1, 2, 3) przełączają mapę na pojedyncze lokalizacje.

```ts
routes: [
  {
    id: 'kosciol-hotel-boss',
    label: 'Przejazd z kościoła na przyjęcie',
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
  title: 'Msza ślubna',
  description: 'Msza z wymianą przysiąg i obrączek w kościele.', // opcjonalnie: null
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

Tablica `alcoholCategories` zawiera 6 kategorii z polem `icon` (`bottle`, `wine`, `red-wine`, `sparkling`, `whisky`, `beer`, `cocktail`). Na podstronie `/alkohole` wyświetlają się one jako **tabela** z kolumnami: Trunek (zdjęcie + nazwa) i Liczba butelek. Każda pozycja ma nazwę, `quantity` (liczba butelek), opcjonalny `description` (np. rodzaj wina) oraz zdjęcie:

```ts
{
  id: 'wina',
  name: 'Wina',
  icon: 'wine',
  items: [
    {
      name: "Chardonnay Vino D'Italia",
      description: 'Białe półwytrawne',
      quantity: 1,
      image: buildImage(
        'alcohols/chardonnay',
        [144, 288],
        288,
        288,
        "Butelka wina Chardonnay Vino D'Italia",
        '60px',
      ),
    },
  ],
},
```

- **Kategorie:** Wódki (Stock, Bocian, Pan Tadeusz), Wódki smakowe (Soplica malinowa, orzech laskowy, wiśniowa), Whisky (Ballantine's, Jack Daniel's, Jim Beam, Grant's), Wina (Chardonnay Vino D'Italia, Appassimento, Prosecco), Piwo (Jasne, Mirosławiec) oraz Inne (Aperol). Ilości zsumowano z listy zakupów (np. Bocian 3 + 12 + 9 = 24 butelki).
- **Zdjęcia:** miniatury produktów leżą w `public/images/alcohols/` (kwadratowe WebP 144 i 288 px, wyświetlane przy pozycji w rozmiarze 48 px). Możesz je podmienić, zachowując nazwy plików, albo ustawić `image: null`.
- **Opisy** (`info`): krótki opis smaku lub charakteru trunku. Pojawia się w dymku po najechaniu na pozycję (urządzenia z myszką), a po kliknięciu / dotknięciu rozwija wiersz szczegółów pod pozycją (ponowne kliknięcie zwija).
- Pusta tablica `items` pokazuje placeholder `pages.alcohols.emptyMessage` („Karta tej kategorii pojawi się wkrótce.”).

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

Większość danych jest już uzupełniona (data i godzina ślubu, godziny mszy i przyjęcia, adresy wszystkich trzech miejsc, strona Hotelu Boss, trasa z kościoła do Hotelu Boss, alkohole, zdjęcia Ani i Pawła w hero, powitaniu, albumie i nagłówkach podstron, zdjęcia miejsc). Przed publikacją uzupełnij lub potwierdź:

- [ ] **Data ślubu** — ustawiona: 17 kwietnia 2027, godzina 15:00 (`wedding.date: '2027-04-17T15:00:00'`). Zmień, jeśli termin się przesunie.
- [ ] **Link do albumu Google Drive** — `photoAlbum.url` jest na razie `null` (sekcja pokazuje placeholder). Gdy album będzie gotowy, wklej link do folderu i upewnij się, że uprawnienia to „Każdy z linkiem może edytować”.
- [ ] **Adresy lokalizacji** — ustawione: kościół `ul. Józefa Ignacego Kraszewskiego 23, Pruszków`, Hotel Boss i Stary Młyn `ul. Żwanowiecka 20, 04-849 Warszawa`.
- [ ] **Godziny** — msza `15:00`, przyjęcie (Stary Młyn) `17:00`; uzupełnij godziny pozostałych punktów `schedule` (obecnie `null` → „Godzina wkrótce”).
- [ ] **Opisy punktów planu** — przykładowe, krótkie opisy w `schedule`; dostosuj do rzeczywistego przebiegu dnia.
- [ ] **Dania w menu** — dodaj pozycje do `items` w `menuCategories` (obecnie puste tablice).
- [ ] **Alkohole** — lista uzupełniona (6 kategorii w formie tabeli: nazwy trunków i liczba butelek ze zsumowanej listy zakupów, zdjęcia produktów). Sprawdź pozycje „Jasne” i „Mirosławiec” w kategorii Piwo — jeśli to konkretne marki, dopisz pełne nazwy i podmień zdjęcia.
- [ ] **Zdjęcia** — hero (desktop i telefon), powitanie (duże i małe), sekcja wspólnego albumu (duże i małe), tła nagłówków `/menu`, `/alkohole`, `/lokalizacje` i `/plan-wesela` (kadr z wideo) oraz `og-cover.jpg` (kadr z wideo): prywatne zdjęcia/nagranie Ani i Pawła; kościół: Wikimedia Commons (Marcin Ziółkowski, CC BY-SA 4.0, z widoczną atrybucją); Hotel Boss i Stary Młyn: zdjęcia z materiałów hotelu; zdjęcia produktów alkoholowych: packshoty ze stron producentów i sklepów (szczegóły i źródła w sekcji [Zdjęcia, fonty i licencje](#zdjęcia-fonty-i-licencje)). Przed publikacją warto ustalić prawa do zdjęć hotelu i produktów (albo zastąpić je własnymi). Przy kościele usuń `photoNote` dopiero po podmianie zdjęcia.
- [ ] **Domena i ścieżka** — strona działa pod **`https://pawel-rawicki.pl/slub-ani-i-pawla/`** (GitHub Pages + `public/CNAME`). Jeśli zmienisz domenę, zaktualizuj `site.siteUrl`, `src/index.html`, `public/robots.txt`, `public/sitemap.xml` i `public/CNAME` (szczegóły w sekcji [Wdrożenie](#wdrożenie-na-hosting-statyczny)), a jeśli chcesz własny podgląd — także `public/images/og-cover.jpg`.
- [ ] **Teksty** — przejrzyj `welcome`, `photoAlbum`, `pages.*`, opis hero, SEO i stopkę, czy odpowiadają Waszemu stylowi.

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

Strona używa routingu po stronie klienta i „czystych” adresów pod ścieżką `/slub-ani-i-pawla/` (`/slub-ani-i-pawla/plan-wesela`, `/slub-ani-i-pawla/menu`, `/slub-ani-i-pawla/alkohole`, `/slub-ani-i-pawla/lokalizacje`). Hosting musi dla nieistniejących plików zwracać `index.html` (kod 200; na GitHub Pages rolę tę pełni `404.html`), inaczej odświeżenie podstrony da 404. Wejście na adres spoza prefiksu (np. `/` lub `/plan-wesela`) jest automatycznie przekierowywane na `/slub-ani-i-pawla/…` — odpowiada za to mały skrypt na początku `index.html` (działa, gdy hosting dla każdej ścieżki zwraca `index.html`).

#### Netlify / Cloudflare Pages

W katalogu `public/` są już gotowe pliki:

- `_redirects` → `/*  /index.html  200`
- `_headers` → nagłówki bezpieczeństwa i cache

Podczas builda są kopiowane do `dist/slub-ani-i-pawla/browser/`. Ponieważ strona ma bazę `/slub-ani-i-pawla/`, opublikuj pliki w podkatalogu `slub-ani-i-pawla/` w katalogu publikacji (np. `publish/slub-ani-i-pawla/index.html`), a w katalogu głównym dodaj przekierowanie `/` → `/slub-ani-i-pawla/` (wzór jak w workflow GitHub Pages poniżej).

#### Apache (np. klasyczny hosting współdzielony)

Wgraj zawartość `dist/slub-ani-i-pawla/browser/` do katalogu `slub-ani-i-pawla/` w katalogu głównym domeny (adres: `https://pawel-rawicki.pl/slub-ani-i-pawla/`) i dodaj plik `.htaccess` w tym katalogu:

```apache
Options -MultiViews
RewriteEngine On
RewriteBase /slub-ani-i-pawla/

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
  server_name pawel-rawicki.pl;
  root /var/www/pawel-rawicki.pl;
  index index.html;

  # Zawartość dist/slub-ani-i-pawla/browser/ wgrywasz do /var/www/pawel-rawicki.pl/slub-ani-i-pawla/
  location /slub-ani-i-pawla/ {
    try_files $uri $uri/ /slub-ani-i-pawla/index.html;
  }

  location ~* \.(?:js|css|woff2|webp|jpg|png|svg|ico)$ {
    expires 30d;
    add_header Cache-Control "public";
  }
}
```

#### GitHub Pages (domyślny deploy)

W repo jest workflow **`.github/workflows/deploy.yml`**, który przy każdym pushu do `main` (oraz ręcznie z zakładki Actions) buduje stronę i publikuje ją na GitHub Pages. Ponieważ strona ma działać pod `/slub-ani-i-pawla/`, workflow po zbudowaniu układa artefakt tak:

```text
pages/                         ← publikowany artefakt (katalog główny domeny)
  index.html                   ← przekierowanie / → /slub-ani-i-pawla/ (z linkami do favicon)
  favicon.ico, favicon.svg, apple-touch-icon.png, icon-*.png  ← ikony domeny (root)
  404.html                     ← kopia index.html aplikacji (fallback dla podstron, np. /slub-ani-i-pawla/plan-wesela)
  CNAME                        ← pawel-rawicki.pl
  .nojekyll
  slub-ani-i-pawla/            ← cała aplikacja (index.html, JS/CSS, images/, fonts/, videos/, …)
```

1. W repozytorium na GitHubie wejdź w **Settings → Pages → Build and deployment → Source** i wybierz **GitHub Actions**.
2. Wypchnij kod na `main` (`git push -u origin main`) — workflow „Deploy to GitHub Pages” zbuduje projekt (`npm ci`, `npm run build`), przygotuje powyższy układ artefaktu i opublikuje katalog `dist/slub-ani-i-pawla/browser/pages`.
3. **Własna domena `pawel-rawicki.pl`** — w repo jest plik `public/CNAME` z wpisem `pawel-rawicki.pl`. Wykonaj jeszcze:
   - w GitHubie: **Settings → Pages → Custom domain** → wpisz `pawel-rawicki.pl` → **Save**; po zweryfikowaniu DNS zaznacz **Enforce HTTPS**,
   - w panelu DNS domeny `pawel-rawicki.pl` ustaw rekordy **A** dla `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (opcjonalnie **AAAA** dla `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`) oraz **CNAME** dla `www`: `czogran.github.io` (jeśli domena ma już inne rekordy A/CNAME, usuń je).
   - Strona działa pod **https://pawel-rawicki.pl/slub-ani-i-pawla/**; wejście na `https://pawel-rawicki.pl/` przekieruje na tę ścieżkę.

Ręcznie (bez Actions) to samo uzyskasz, przygotowując katalog publikacji według powyższego schematu.

### 3. Domena, HTTPS i ścieżka `/slub-ani-i-pawla/`

- Strona ma bazę **`/slub-ani-i-pawla/`** jako pierwszy człon adresu: `baseHref` w `angular.json`, `<base href="/slub-ani-i-pawla/">` + skrypt przekierowujący w `src/index.html`, `start_url`/`scope` w `public/site.webmanifest` oraz adresy `https://pawel-rawicki.pl/slub-ani-i-pawla/...` w `site.siteUrl`, `src/index.html`, `public/robots.txt` i `public/sitemap.xml`. Domena jest też wpisana w `public/CNAME` (dla GitHub Pages).
- Wszystkie zdjęcia, fonty i wideo używają ścieżek względnych (`images/...`, `fonts/...`, `videos/...`), więc działają względem `<base href>`.
- **Jeśli zmienisz domenę**, zaktualizuj: `site.siteUrl` w `wedding.config.ts`, adresy `canonical`, `og:url`, `og:image`, `twitter:image` w `src/index.html`, `public/robots.txt`, `public/sitemap.xml` oraz `public/CNAME`.
- **Jeśli zmienisz nazwę podkatalogu / chcesz stronę w katalogu głównym**, zmień razem: `baseHref` (`angular.json`), `<base href>` + skrypt przekierowania (`src/index.html`), `start_url`/`scope` (manifest), adresy w `siteUrl`, `index.html`, `robots.txt`, `sitemap.xml`, układ artefaktu w `.github/workflows/deploy.yml` (folder z aplikacją i przekierowanie w root `index.html`).
- Po podpięciu domeny włącz darmowy certyfikat **HTTPS** i wymuś przekierowanie z `http://` oraz z `www` na wersję docelową.

### 4. Po wdrożeniu

- Sprawdź w DevTools, czy wszystkie podstrony ładują się po odświeżeniu (F5).
- Sprawdź, czy po ustawieniu `photoAlbum.url` link do albumu Google Drive otwiera się w nowej karcie i pozwala dodać plik (przy `url: null` w sekcji albumu widoczny jest placeholder).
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

### Zdjęcia (Ania i Paweł, Wikimedia Commons, materiały Hotelu Boss i zdjęcia produktów)

W `public/images/` nie ma już żadnych zdjęć poglądowych z banków — wszystkie zdjęcia pochodzą z materiałów Ani i Pawła albo z miejsc/produktów wskazanych przez nich.

1. **Zdjęcia Ani i Pawła (prywatne)** — kadry z prywatnego archiwum Pary Młodej (zdjęcia z telefonu), przycięte i zapisane jako WebP. Zdjęcia hero i nagłówków podstron to kompozycje: rozmyte, przyciemnione tło + mniejsze całe zdjęcie na środku (żeby cała scena była widoczna). `og-cover.jpg` (podgląd linku) i `header-plan-*` to klatki z prywatnego nagrania wideo (to samo, z którego zrobiono tło wideo `/plan-wesela`):

| Pliki w `public/images/`     | Gdzie widać                                                       | Proporcje | Szerokości         |
| ---------------------------- | ----------------------------------------------------------------- | --------- | ------------------ |
| `hero-desktop-*`             | tło hero na stronie głównej (desktop/tablet)                      | 2:1       | 960, 1600, 2400 px |
| `hero-mobile-*`              | tło hero na stronie głównej (telefon)                             | 9:16      | 480, 800, 1080 px  |
| `welcome-couple-*`           | sekcja powitania („Cześć, miło Was tutaj widzieć!”)               | 4:5       | 560, 900, 1200 px  |
| `welcome-rings-*`            | małe zdjęcie w sekcji powitania                                   | 4:3       | 420, 720, 900 px   |
| `album-confetti-*`           | sekcja wspólnego albumu (prośba o zdjęcia)                        | 4:5       | 560, 900, 1100 px  |
| `album-sparklers-*`          | małe zdjęcie w sekcji wspólnego albumu                            | 16:11     | 480, 800, 1120 px  |
| `header-menu-*`              | tło nagłówka `/menu` (desktop/tablet)                             | 2:1       | 900, 1400, 2000 px |
| `header-menu-mobile-*`       | tło nagłówka `/menu` (telefon)                                    | 3:4       | 480, 800, 1080 px  |
| `header-photobooth-*`        | tło nagłówka `/fotobudka` (desktop/tablet)                        | 2:1       | 900, 1400, 2000 px |
| `header-photobooth-mobile-*` | tło nagłówka `/fotobudka` (telefon)                               | 3:4       | 480, 800, 1080 px  |
| `header-alcohols-*`          | tło nagłówka `/alkohole` (desktop/tablet)                         | 2:1       | 900, 1400, 2000 px |
| `header-alcohols-mobile-*`   | tło nagłówka `/alkohole` (telefon)                                | 3:4       | 480, 800, 1080 px  |
| `header-locations-*`         | tło nagłówka `/lokalizacje` (desktop/tablet)                      | 2:1       | 900, 1400, 2000 px |
| `header-locations-mobile-*`  | tło nagłówka `/lokalizacje` (telefon)                             | 3:4       | 480, 800, 1080 px  |
| `header-plan-*`              | zapasowe tło nagłówka `/plan-wesela` (kadr z wideo)               | 2:1       | 900, 1400, 2000 px |
| `header-plan-mobile-*`       | zapasowe tło nagłówka `/plan-wesela` na telefon (kadr z wideo)    | 3:4       | 480, 800, 1080 px  |
| `og-cover.jpg`               | podgląd linku w mediach społecznościowych (kadr z wideo + napisy) | 1200×630  | —                  |

Nazwy plików (`welcome-couple`, `welcome-rings`, `album-confetti`, `album-sparklers`, `hero-*`, `header-*`) można podmienić w `wedding.config.ts` (wystarczy zmienić nazwę i wymiary w `buildImage`). Źródłowe zdjęcia z telefonu są w prywatnym archiwum Ani i Pawła (poza repozytorium).

2. **Zdjęcia miejsc (Hotel Boss, Stary Młyn)** — rzeczywiste zdjęcia pobrane z materiałów promocyjnych hotelu:

| Pliki w `public/images/` | Skąd pobrano                                                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `location-hotel-*`       | `https://boss-hotel-warsaw.booked.com.pl/data/Photos/OriginalPhoto/12782/1278266/1278266506/Hotel-Boss-Warsaw-Exterior.JPEG` (Booked / strona hotelu) |
| `location-mill-*`        | `https://wa-uploads.profitroom.com/hotelbosswarszawa/960x960/17758210920128_.img1254.webp` (strona hotelu)                                            |

Oba pliki zostały przycięte do proporcji 4:3, przeskalowane do szerokości 520, 840 i 1100 px oraz zapisane w formacie WebP. Są to zdjęcia promocyjne hotelu, a nie materiały na wolnej licencji — przed publikacją warto potwierdzić zgodę hotelu na ich użycie albo zastąpić je własnymi fotografiami (wtedy `photoNote` pozostaje `null`).

3. **Zdjęcia produktów alkoholowych** — miniatury w `public/images/alcohols/` (kwadratowe WebP 144 i 288 px na białym tle, wyświetlane w rozmiarze 48 px). Przygotowano je na podstawie zdjęć produktowych ze stron producentów, sklepów oraz bazy Open Food Facts:

| Pliki w `public/images/alcohols/`                              | Źródło zdjęcia                                                     |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| `stock-*`                                                      | wina-mp.pl (Stock Vodka 0,5 l)                                     |
| `bocian-*`                                                     | wodkabocian.pl (oficjalny packshot butelki)                        |
| `pan-tadeusz-*`                                                | alkoholenajurze.pl (Wódka Pan Tadeusz 0,5 l)                       |
| `soplica-malinowa-*`, `soplica-orzech-*`, `soplica-wisniowa-*` | soplica.pl (oficjalne grafiki: Malinowa, Orzech Laskowy, Wiśniowa) |
| `ballantines-*`, `jack-daniels-*`, `jim-beam-*`                | Open Food Facts (packshoty whisky)                                 |
| `grants-*`                                                     | Open Food Facts (Grant's)                                          |
| `chardonnay-*`                                                 | marekkondrat.pl (Gufo Chardonnay Vino Varietale d'Italia)          |
| `appassimento-*`                                               | Open Food Facts (Appassimento Puglia IGT — Bastioni)               |
| `prosecco-*`                                                   | Open Food Facts (Riccadonna Prosecco)                              |
| `jasne-*`                                                      | taniahurtownia.pl (Łomża Jasne 0,5 l)                              |
| `miroslawiec-*`                                                | allepiwo.pl (Miłosław Jasne Pełne 0,5 l)                           |
| `aperol-*`                                                     | Open Food Facts (Aperol 0,7 l)                                     |

Są to zdjęcia poglądowe produktów (prawa należą do ich autorów) — służą tylko do zidentyfikowania trunków na prywatnej stronie weselnej. Można je podmienić na własne, zachowując nazwy plików.

### Zdjęcie kościoła (Wikimedia Commons)

Zdjęcie `location-church-*` (karta kościoła na stronie głównej i podstronie `/lokalizacje`) przedstawia rzeczywisty Kościół Świętego Kazimierza w Pruszkowie i pochodzi z Wikimedia Commons:

- **Autor:** Marcin Ziółkowski,
- **Źródło:** [File:Parafia św. Kazimierza w Pruszkowie.jpg](https://commons.wikimedia.org/wiki/File:Parafia_%C5%9Bw._Kazimierza_w_Pruszkowie.jpg),
- **Licencja:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pl),
- **Zmiany:** kadr przycięty do proporcji 4:3, przeskalowany do szerokości 520, 840 i 1100 px oraz zapisany w formacie WebP.

Pliki `location-church-*` są utworami zależnymi i również podlegają licencji CC BY-SA 4.0. Atrybucja jest widoczna na karcie lokalizacji jako plakietka `photoNote` („Fot. Marcin Ziółkowski · CC BY-SA 4.0”). Jeśli podmienisz zdjęcie na własne, ustaw `photoNote: null`.

### Wideo (tło planu wesela)

Nagłówek `/plan-wesela` ma w tle wyciszone, zapętlone wideo z prywatnego nagrania Ani i Pawła (skonwertowane z HEVC 10-bit do uniwersalnego H.264 / yuv420p):

- `public/videos/plan-bg.mp4` — 1280×720 (desktop/tablet), bez ścieżki dźwiękowej, `faststart`,
- `public/videos/plan-bg-mobile.mp4` — 576×720 (pionowy kadr na telefon, do 767 px),
- `public/videos/plan-video-poster.jpg`, `plan-video-poster-mobile.jpg` — klatki-posterki.

Przy włączonym „ograniczeniu animacji” (`prefers-reduced-motion`) wideo się nie wyświetla — zostaje zdjęcie `header-plan-*` / `header-plan-mobile-*` (kadr z tego samego nagrania, czyli również zdjęcie Ani i Pawła).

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
Uruchom `npm start -- --port 4300` i otwórz `http://localhost:4300/slub-ani-i-pawla/`.

**Odświeżenie podstrony daje 404 po wdrożeniu.**
Brakuje przekierowania SPA na hostingu — wróć do sekcji [Routing SPA](#2-routing-spa-ważne).

**Zdjęcia się nie zmieniły po podmianie.**
Upewnij się, że nazwa pliku w `public/images/` dokładnie odpowiada nazwie w `buildImage(...)`, a przeglądarka nie trzyma starej wersji z cache (odśwież z pominięciem cache lub przebuduj projekt).

**Chcę zmienić kolorystykę lub typografię.**
Paleta i rozmiary znajdują się w zmiennych CSS na górze `src/styles.scss` (`:root`), a style poszczególnych sekcji — w plikach `.scss` obok komponentów.

---

Stworzone z miłością dla Ani i Pawła. 💛
