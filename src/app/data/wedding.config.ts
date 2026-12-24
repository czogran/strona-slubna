import { WeddingConfig } from '../models/wedding.models';
import { buildImage } from './image-builder';

/**
 * JEDNO MIEJSCE DO EDYCJI TREŚCI STRONY
 * ------------------------------------------------------------------
 * Wszystkie teksty, daty, linki, zdjęcia, lokalizacje, harmonogram,
 * menu i alkohole znajdują się w tym pliku. Komponenty jedynie je
 * prezentują — zmiany tutaj od razu aktualizują stronę.
 *
 * Pola oznaczone jako `null` są celowo puste: interfejs pokaże w ich
 * miejscu elegancki placeholder (np. "Adres podamy wkrótce").
 */
export const WEDDING_CONFIG: WeddingConfig = {
  site: {
    name: 'Ania & Paweł',
    // Adres publikacji (domena) — używany w SEO,
    // canonical i Open Graph. Przy innej domenie/ścieżce zmień go tutaj oraz w src/index.html,
    // public/robots.txt i public/sitemap.xml.
    siteUrl: 'https://pawel-rawicki.pl/slub-ani-i-pawla',
    ogImage: '/images/og-cover.jpg',
  },

  couple: {
    firstName: 'Ania',
    secondName: 'Paweł',
  },

  wedding: {
    // Data i godzina ślubu w formacie ISO. Gdy wartość to null, strona pokaże dateFallback.
    date: '2027-04-17T15:00:00',
    dateFallback: 'Data ślubu wkrótce',
    city: 'Pruszków',
  },

  hero: {
    eyebrow: 'Bierzemy ślub',
    ctaLabel: 'Zobacz plan wesela',
    scrollLabel: 'Przewiń do powitania',
    image: buildImage(
      'hero-desktop',
      [960, 1600, 2400],
      2400,
      1543,
      'Ania i Paweł z uśmiechem na tle ściany budynku — wspólne selfie w słoneczny dzień',
      '100vw',
      '50% 42%',
    ),
    imageMobile: buildImage(
      'hero-mobile',
      [480, 800, 1080],
      1080,
      1920,
      'Ania i Paweł z uśmiechem na tle ściany budynku — wspólne selfie w słoneczny dzień',
      '100vw',
      '50% 50%',
    ),
  },

  welcome: {
    eyebrow: 'Powitanie',
    title: 'Cześć, miło Was',
    accent: 'tutaj widzieć!',
    lead: 'Bardzo się cieszymy, że spędzicie ten dzień razem z nami.',
    paragraphs: [
      'Na tej stronie znajdziecie najważniejsze informacje o naszym ślubie i weselu — plan dnia, menu, alkohole, lokalizacje i wspólny album zdjęć.',
      'Nie możemy się doczekać, aż się spotkamy z Wami!',
    ],
    signature: ['Ania i Paweł'],
    image: buildImage(
      'welcome-couple',
      [560, 900, 1200],
      1200,
      1500,
      'Ania i Paweł podczas górskiej wycieczki — wspólne selfie na tle skał i błękitnego nieba',
      '(max-width: 991px) 86vw, 42vw',
    ),
    detailImage: buildImage(
      'welcome-rings',
      [420, 720, 900],
      900,
      675,
      'Ania i Paweł na tle gotyckiej katedry — wspólne selfie w słońcu',
      '(max-width: 991px) 42vw, 20vw',
    ),
  },

  photoAlbum: {
    eyebrow: 'Nasz wspólny album',
    title: 'Ten dzień w',
    accent: 'Waszych zdjęciach',
    lead: 'Uwieczniliście jakieś wyjątkowe chwile? Podzielcie się nimi z nami!',
    body: 'Stworzyliśmy wspólny album, do którego możecie dodawać zdjęcia i filmiki z naszego wesela.',
    buttonLabel: 'Dodaj zdjęcia z wesela',
    // Wspólny folder Google Drive (uprawnienia: każdy z linkiem może edytować).
    url: 'https://drive.google.com/drive/folders/1o5hrLHBOAOGQVumWHOeSPFWMly6IicAm?usp=sharing',
    note: 'Otworzy się wspólny folder Google Drive w nowej karcie',
    image: buildImage(
      'album-confetti',
      [560, 900, 1100],
      1100,
      1375,
      'Ania i Paweł z medalami po biegu — wspólne selfie',
      '(max-width: 991px) 78vw, 38vw',
    ),
    secondaryImage: buildImage(
      'album-sparklers',
      [480, 800, 1120],
      1120,
      770,
      'Ania i Paweł na tle kwitnącej magnolii — wspólne zdjęcie wiosną',
      '(max-width: 991px) 48vw, 22vw',
    ),
  },

  /**
   * LOKALIZACJE
   * - address: pełny adres lub null (wyświetli się "Adres podamy wkrótce").
   * - time: godzina, np. '15:00', lub null.
   * - mapQuery: zapytanie do Google Maps. Po uzupełnieniu adresu możesz
   *   wpisać tutaj pełny adres, aby mapa wskazywała dokładny punkt.
   * - websiteUrl / websiteLabel: link do strony miejsca (np. hotelu) i jego etykieta.
   *   Ustaw null, aby ukryć link.
   * - photoNote: podpis na zdjęciu (np. atrybucja). Ustaw null po podmianie zdjęcia
   *   na własne. Przy zdjęciu z licencją CC trzeba zachować atrybucję albo zastąpić
   *   je własną fotografią.
   */
  locations: [
    {
      id: 'kosciol',
      kind: 'church',
      eyebrow: 'Msza',
      name: 'Kościół Świętego Kazimierza w Pruszkowie',
      shortName: 'Kościół św. Kazimierza',
      address: 'ul. Józefa Ignacego Kraszewskiego 23, Pruszków',
      timeLabel: 'Msza',
      time: '15:00',
      details: null,
      image: buildImage(
        'location-church',
        [520, 840, 1100],
        1100,
        825,
        'Kościół Świętego Kazimierza w Pruszkowie z lotu ptaka w ciepłym świetle zachodzącego słońca',
        '(max-width: 1019px) 92vw, 32vw',
        '50% 50%',
      ),
      mapQuery: 'Kościół Świętego Kazimierza w Pruszkowie',
      ctaLabel: 'Nawiguj do kościoła',
      websiteUrl: null,
      websiteLabel: null,
      photoNote: 'Fot. Marcin Ziółkowski · CC BY-SA 4.0',
    },
    {
      id: 'hotel-boss',
      kind: 'reception',
      eyebrow: 'Parking & nocleg',
      name: 'Hotel Boss',
      shortName: 'Hotel Boss',
      address: 'ul. Żwanowiecka 20, 04-849 Warszawa',
      timeLabel: null,
      time: null,
      details: null,
      image: buildImage(
        'location-hotel',
        [520, 840, 1100],
        1100,
        825,
        'Ogród przed wejściem do Hotelu Boss — podcień z napisem HOTEL BOSS, latarnie z kwiatami i stojaki na rowery',
        '(max-width: 1019px) 92vw, 32vw',
        '0% 50%',
      ),
      mapQuery: 'Hotel Boss',
      ctaLabel: 'Nawiguj do Hotelu Boss',
      websiteUrl: 'https://www.hotelboss.pl/',
      websiteLabel: 'Strona Hotelu Boss',
      photoNote: null,
    },
    {
      id: 'stary-mlyn',
      kind: 'venue',
      eyebrow: 'Przyjęcie',
      name: 'Stary Młyn',
      shortName: 'Stary Młyn',
      // Ten sam adres co Hotel Boss — Stary Młyn jest po drugiej stronie ulicy.
      address: 'ul. Żwanowiecka 20, 04-849 Warszawa',
      timeLabel: 'Przyjęcie',
      time: '17:00',
      details: 'Stary Młyn znajduje się po drugiej stronie ulicy od Hotelu Boss.',
      image: buildImage(
        'location-mill',
        [520, 840, 1100],
        1100,
        825,
        'Drewniano-kamienny budynek Starego Młyna z kołem młyńskim wśród sosen',
        '(max-width: 1019px) 92vw, 32vw',
        '50% 50%',
      ),
      mapQuery: 'Stary Młyn',
      ctaLabel: 'Nawiguj do Starego Młyna',
      websiteUrl: null,
      websiteLabel: null,
      photoNote: null,
    },
  ],

  /**
   * TRASY MIĘDZY LOKALIZACJAMI
   * Wyświetlają się nad mapą w bloku "Dojazd" (strona główna) oraz na podstronie /lokalizacje.
   * Pierwsza trasa jest domyślną zakładką dużej mapy — mapa od razu pokazuje trasę dojazdu.
   * originId i destinationId muszą odpowiadać polom `id` z tablicy `locations`.
   * Link "Wyznacz trasę" otwiera Google Maps z ustawionym startem i celem.
   */
  routes: [
    {
      id: 'kosciol-hotel-boss',
      label: 'Przejazd z kościoła na przyjęcie',
      originId: 'kosciol',
      destinationId: 'hotel-boss',
    },
  ],

  pages: {
    plan: {
      hero: {
        eyebrow: 'Dzień ślubu',
        title: 'Plan',
        accent: 'wesela',
        subtitle: '',
        image: buildImage(
          'header-plan',
          [900, 1400, 2000],
          2000,
          1000,
          'Ania i Paweł nad górskim jeziorem — kadr z nagrania wideo',
          '100vw',
          '50% 45%',
        ),
        imageMobile: buildImage(
          'header-plan-mobile',
          [480, 800, 1080],
          1080,
          1440,
          'Ania i Paweł nad górskim jeziorem — kadr z nagrania wideo',
          '100vw',
          '50% 45%',
        ),
        // Tło wideo nagłówka planu (wyciszone, zapętlone). Zdjęcie powyżej (kadr z tego
        // samego nagrania) zostaje jako fallback przy „ograniczonych animacjach”.
        video: {
          src: 'videos/plan-bg.mp4',
          srcMobile: 'videos/plan-bg-mobile.mp4',
          poster: 'videos/plan-video-poster.jpg',
          posterMobile: 'videos/plan-video-poster-mobile.jpg',
        },
      },
      intro: {
        eyebrow: 'Harmonogram',
        title: 'Nasz dzień krok po',
        accent: 'kroku',
        lead: '',
      },
      outro: 'Nie możemy się doczekać każdego z tych momentów — zwłaszcza tych spędzonych z Wami.',
    },

    menu: {
      hero: {
        eyebrow: 'Smaki wieczoru',
        title: 'Menu',
        accent: 'weselne',
        subtitle: '',
        image: buildImage(
          'header-menu',
          [900, 1400, 2000],
          2000,
          1000,
          'Ania i Paweł przy stoliku w restauracji — wspólne selfie z jedzeniem',
          '100vw',
          '50% 45%',
        ),
        imageMobile: buildImage(
          'header-menu-mobile',
          [480, 800, 1080],
          1080,
          1440,
          'Ania i Paweł przy stoliku w restauracji — wspólne selfie z jedzeniem',
          '100vw',
          '50% 45%',
        ),
      },
      intro: {
        eyebrow: 'Karta dań',
        title: 'Smaki, które',
        accent: 'poznamy razem',
        lead: '',
      },
      emptyMessage: 'Szczegóły tej części menu pojawią się wkrótce.',
      footNote: 'Menu będziemy aktualizować na bieżąco, gdy tylko ustalimy ostatnie szczegóły.',
    },

    alcohols: {
      hero: {
        eyebrow: 'Na dobry nastrój',
        title: 'Alkohole',
        accent: 'na weselu',
        subtitle: '',
        image: buildImage(
          'header-alcohols',
          [900, 1400, 2000],
          2000,
          1000,
          'Ania i Paweł wieczorem — wspólne selfie w świetle latarni',
          '100vw',
          '50% 35%',
        ),
        imageMobile: buildImage(
          'header-alcohols-mobile',
          [480, 800, 1080],
          1080,
          1440,
          'Ania i Paweł wieczorem — wspólne selfie w świetle latarni',
          '100vw',
          '50% 35%',
        ),
      },
      intro: {
        eyebrow: 'Karta trunków',
        title: 'Co będzie w',
        accent: 'weselnym barze',
        lead: '',
      },
      emptyMessage: 'Karta tej kategorii pojawi się wkrótce.',
    },

    locations: {
      hero: {
        eyebrow: 'Jak do nas trafić',
        title: 'Lokalizacje',
        accent: 'naszego dnia',
        subtitle: '',
        image: buildImage(
          'header-locations',
          [900, 1400, 2000],
          2000,
          1000,
          'Ania i Paweł w górach na tle ośnieżonych szczytów — wspólne selfie w słońcu',
          '100vw',
          '50% 45%',
        ),
        imageMobile: buildImage(
          'header-locations-mobile',
          [480, 800, 1080],
          1080,
          1440,
          'Ania i Paweł w górach na tle ośnieżonych szczytów — wspólne selfie w słońcu',
          '100vw',
          '50% 45%',
        ),
      },
      intro: {
        eyebrow: 'Lokalizacje',
        title: 'Gdzie',
        accent: 'co jest',
        lead: '',
      },
    },

    photobooth: {
      eyebrow: 'Fotobudka',
      title: 'Fotobudka',
      accent: 'wkrótce',
      text: 'Ta część strony jest jeszcze w przygotowaniu.',
    },

    notFound: {
      eyebrow: 'Błąd 404',
      title: 'Ta ścieżka prowadzi',
      accent: 'donikąd',
      text: 'Wygląda na to, że link jest nieaktualny albo strona zmieniła miejsce. Wróćcie na stronę główną — tam czekają wszystkie weselne informacje.',
      ctaLabel: 'Wróć na stronę główną',
    },
  },

  /**
   * HARMONOGRAM
   * Godziny wpisz w polu `time` (np. '15:00'). Wartość null oznacza,
   * że wyświetli się napis "Godzina wkrótce" — bez wymyślania godziny.
   */
  schedule: [
    {
      id: 'ceremonia',
      time: '15:00',
      title: 'Msza ślubna',
      description: 'Msza z wymianą przysiąg i obrączek w kościele.',
      icon: 'rings',
    },
    {
      id: 'przyjazd',
      time: null,
      title: 'Przyjazd na salę',
      description: 'Wspólny przejazd na miejsce przyjęcia.',
      icon: 'car',
    },
    {
      id: 'powitanie',
      time: null,
      title: 'Powitanie Pary Młodej',
      description: 'Chwila, w której witamy się z Wami na sali.',
      icon: 'sparkles',
    },
    {
      id: 'obiad',
      time: null,
      title: 'Obiad',
      description: 'Wspólny obiad przy stołach.',
      icon: 'dinner',
    },
    {
      id: 'pierwszy-taniec',
      time: null,
      title: 'Pierwszy taniec',
      description: 'Nasz pierwszy taniec — zapraszamy do oglądania.',
      icon: 'heart',
    },
    {
      id: 'zabawa',
      time: null,
      title: 'Zabawa weselna',
      description: 'Czas na taniec i dobrą zabawę w gronie najbliższych.',
      icon: 'music',
    },
    {
      id: 'tort',
      time: null,
      title: 'Tort',
      description: 'Wspólne krojenie i degustacja weselnego tortu.',
      icon: 'cake',
    },
    {
      id: 'oczepiny',
      time: null,
      title: 'Oczepiny',
      description: 'Tradycyjny moment oczepin w gronie gości.',
      icon: 'crown',
    },
  ],

  /**
   * MENU WESELNE
   * Każda kategoria ma tablicę `items`. Dodawaj dania w postaci:
   *
   *   items: [
   *     {
   *       name: 'Nazwa dania',
   *       description: 'Krótki opis składników lub dodatków.', // opcjonalnie
   *       image: null, // lub buildImage(...) — opcjonalnie
   *     },
   *   ]
   *
   * Dopóki tablica jest pusta, strona pokazuje elegancki placeholder.
   */
  menuCategories: [
    {
      id: 'przystawki',
      name: 'Przystawki',
      note: 'Na start — gdy wszyscy zajmą miejsca przy stołach.',
      items: [],
    },
    {
      id: 'obiad',
      name: 'Obiad',
      note: 'Ciepłe dania podawane przy stole.',
      items: [],
    },
    {
      id: 'dania-gorace',
      name: 'Dania gorące',
      note: 'Kolejne smaki prosto z kuchni.',
      items: [],
    },
    {
      id: 'zimna-plyta',
      name: 'Zimna płyta',
      note: 'Wędliny, sery i dodatki na wspólnym stole.',
      items: [],
    },
    {
      id: 'desery',
      name: 'Desery',
      note: 'Słodka przerwa między tańcami.',
      items: [],
    },
    {
      id: 'tort',
      name: 'Tort',
      note: 'Nasz weselny tort — moment, na który czekamy.',
      items: [],
    },
    {
      id: 'napoje',
      name: 'Napoje',
      note: 'Kawa, herbata i chłodne napoje przez cały wieczór.',
      items: [],
    },
  ],

  /**
   * ALKOHOLE
   * Każda pozycja ma nazwę, opcjonalny rodzaj (description), pojemność (volume),
   * liczbę butelek (quantity) oraz zdjęcie (pliki w public/images/alcohols/).
   */
  alcoholCategories: [
    {
      id: 'wodki',
      name: 'Wódki',
      icon: 'bottle',
      items: [
        {
          name: 'Stock',
          volume: '0,5 l',
          quantity: '2 butelki',
          info: 'Czysta wódka zbożowa — łagodna i delikatna w smaku.',
          image: buildImage('alcohols/stock', [144, 288], 288, 288, 'Butelka wódki Stock', '60px'),
        },
        {
          name: 'Bocian',
          volume: '0,5 l',
          quantity: '24 butelki',
          info: 'Polska wódka czysta o lekkim, zbożowym profilu.',
          image: buildImage(
            'alcohols/bocian',
            [144, 288],
            288,
            288,
            'Butelka wódki Bocian',
            '60px',
          ),
        },
        {
          name: 'Pan Tadeusz',
          volume: '0,5 l',
          quantity: '22 butelki',
          info: 'Klasyczna wódka z żyta i pszenicy, z subtelną słodyczą.',
          image: buildImage(
            'alcohols/pan-tadeusz',
            [144, 288],
            288,
            288,
            'Butelka wódki Pan Tadeusz',
            '60px',
          ),
        },
      ],
    },
    {
      id: 'wodki-smakowe',
      name: 'Wódki smakowe',
      icon: 'bottle',
      items: [
        {
          name: 'Soplica malinowa',
          volume: '0,5 l',
          quantity: '2 butelki',
          info: 'Nalewka na dojrzałych malinach — owocowa i przyjemnie słodka.',
          image: buildImage(
            'alcohols/soplica-malinowa',
            [144, 288],
            288,
            288,
            'Butelka Soplicy Malinowej',
            '60px',
          ),
        },
        {
          name: 'Soplica orzech laskowy',
          volume: '0,5 l',
          quantity: '3 butelki',
          info: 'Nalewka o smaku orzecha laskowego — kremowa i łagodna.',
          image: buildImage(
            'alcohols/soplica-orzech',
            [144, 288],
            288,
            288,
            'Butelka Soplicy Orzech Laskowy',
            '60px',
          ),
        },
        {
          name: 'Soplica wiśniowa',
          volume: '0,5 l',
          quantity: '3 butelki',
          info: 'Nalewka z polskich wiśni, z wyraźną nutą pestki.',
          image: buildImage(
            'alcohols/soplica-wisniowa',
            [144, 288],
            288,
            288,
            'Butelka Soplicy Wiśniowej',
            '60px',
          ),
        },
      ],
    },
    {
      id: 'whisky',
      name: 'Whisky',
      icon: 'whisky',
      items: [
        {
          name: "Ballantine's",
          volume: '1 l',
          quantity: '1 butelka',
          info: 'Szkocka whisky blend — łagodna, z nutami miodu i wanilii.',
          image: buildImage(
            'alcohols/ballantines',
            [144, 288],
            288,
            288,
            "Butelka whisky Ballantine's",
            '60px',
          ),
        },
        {
          name: "Jack Daniel's",
          volume: '0,7 l',
          quantity: '1 butelka',
          info: 'Tennessee whiskey filtrowana przez klonowy węgiel, z nutą wanilii i karmelu.',
          image: buildImage(
            'alcohols/jack-daniels',
            [144, 288],
            288,
            288,
            "Butelka whisky Jack Daniel's",
            '60px',
          ),
        },
        {
          name: 'Jim Beam',
          volume: '0,7 l',
          quantity: '1 butelka',
          info: 'Kentucky straight bourbon o słodko-dębowym, waniliowym charakterze.',
          image: buildImage(
            'alcohols/jim-beam',
            [144, 288],
            288,
            288,
            'Butelka bourbonu Jim Beam',
            '60px',
          ),
        },
        {
          name: "Grant's",
          volume: '0,7 l',
          quantity: '2 butelki',
          info: 'Szkocka whisky blend o lekkim, zbożowo-owocowym profilu.',
          image: buildImage(
            'alcohols/grants',
            [144, 288],
            288,
            288,
            "Butelka whisky Grant's",
            '60px',
          ),
        },
      ],
    },
    {
      id: 'wina',
      name: 'Wina',
      icon: 'wine',
      items: [
        {
          name: "Chardonnay Vino D'Italia",
          description: 'Białe półwytrawne',
          volume: '0,75 l',
          quantity: '1 butelka',
          info: 'Włoskie białe półwytrawne — świeże, owocowe, z nutą jabłka i cytrusów.',
          image: buildImage(
            'alcohols/chardonnay',
            [144, 288],
            288,
            288,
            "Butelka wina Chardonnay Vino D'Italia",
            '60px',
          ),
        },
        {
          name: 'Appassimento',
          description: 'Czerwone półwytrawne',
          volume: '0,75 l',
          quantity: '1 butelka',
          info: 'Włoskie czerwone półwytrawne z podsuszanych winogron — pełne, z nutą śliwki i czekolady.',
          image: buildImage(
            'alcohols/appassimento',
            [144, 288],
            288,
            288,
            'Butelka wina Appassimento',
            '60px',
          ),
        },
        {
          name: 'Prosecco',
          description: 'Musujące',
          volume: '0,75 l',
          quantity: '4 butelki',
          info: 'Włoskie wino musujące — lekkie, bąbelkowe, z nutami zielonego jabłka.',
          image: buildImage('alcohols/prosecco', [144, 288], 288, 288, 'Butelka Prosecco', '60px'),
        },
      ],
    },
    {
      id: 'piwo',
      name: 'Piwo',
      icon: 'beer',
      items: [
        {
          name: 'Jasne',
          quantity: '6 butelek',
          info: 'Klasyczny jasny lager — orzeźwiający, z delikatną chmielową goryczką.',
          image: buildImage('alcohols/jasne', [144, 288], 288, 288, 'Butelka piwa jasnego', '60px'),
        },
        {
          name: 'Mirosławiec',
          quantity: '20 butelek',
          info: 'Jasne piwo o zbalansowanym, słodowo-chmielowym smaku.',
          image: buildImage(
            'alcohols/miroslawiec',
            [144, 288],
            288,
            288,
            'Butelka piwa Mirosławiec',
            '60px',
          ),
        },
      ],
    },
    {
      id: 'inne',
      name: 'Inne',
      icon: 'cocktail',
      items: [
        {
          name: 'Aperol',
          volume: '0,7 l',
          quantity: '2 butelki',
          info: 'Włoski aperitif o gorzko-słodkim, pomarańczowym smaku.',
          image: buildImage('alcohols/aperol', [144, 288], 288, 288, 'Butelka Aperolu', '60px'),
        },
      ],
    },
  ],

  seo: {
    home: {
      title: 'Ania & Paweł — bierzemy ślub',
      description:
        'Oficjalna strona ślubna Ani i Pawła — ślub 17 kwietnia 2027 o godz. 15:00. Plan dnia, menu, alkohole, lokalizacje, mapy dojazdu oraz wspólny album zdjęć z wesela.',
    },
    plan: {
      title: 'Plan wesela — Ania & Paweł',
      description:
        'Harmonogram dnia ślubu Ani i Pawła — 17 kwietnia 2027, godz. 15:00: msza, przyjazd na salę, obiad, pierwszy taniec, zabawa, tort i oczepiny.',
    },
    menu: {
      title: 'Menu weselne — Ania & Paweł',
      description:
        'Menu weselne Ani i Pawła: przystawki, obiad, dania gorące, zimna płyta, desery, tort i napoje.',
    },
    alcohols: {
      title: 'Alkohole na weselu — Ania & Paweł',
      description:
        'Karta alkoholi na wesele Ani i Pawła: wódki, wina białe, czerwone i musujące, whisky, piwo oraz drinki i koktajle.',
    },
    locations: {
      title: 'Lokalizacje i dojazd — Ania & Paweł',
      description:
        'Kościół Świętego Kazimierza w Pruszkowie, Hotel Boss i Stary Młyn — adresy, mapy i nawigacja na wesele Ani i Pawła 17 kwietnia 2027.',
    },
    photobooth: {
      title: 'Fotobudka — Ania & Paweł',
      description: 'Fotobudka na weselu Ani i Pawła — szczegóły wkrótce.',
    },
    notFound: {
      title: 'Nie znaleziono strony — Ania & Paweł',
      description: 'Ta strona nie istnieje. Wróć na stronę główną wesela Ani i Pawła.',
    },
  },
};
