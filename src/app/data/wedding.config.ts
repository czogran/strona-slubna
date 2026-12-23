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
    // Adres publikacji — używany w SEO, canonical i Open Graph.
    siteUrl: 'https://slub-ani-i-pawla.pl',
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
      'Para młoda w ciepłym świetle zachodzącego słońca — pan młody i panna młoda z bukietem',
      '100vw',
      '50% 42%',
    ),
    imageMobile: buildImage(
      'hero-mobile',
      [480, 800, 1080],
      1080,
      1350,
      'Zbliżenie na pannę młodą z bukietem i pana młodego w blasku słońca',
      '100vw',
      '50% 45%',
    ),
  },

  welcome: {
    eyebrow: 'Witajcie',
    title: 'Witajcie na naszej',
    accent: 'weselnej stronie!',
    lead: 'Cieszymy się, że będziecie z nami w tym wyjątkowym dniu.',
    paragraphs: [
      'Przygotowaliśmy tutaj wszystkie najważniejsze informacje, które pomogą Wam wspólnie z nami celebrować ten piękny moment.',
      'Nie możemy się doczekać, aż spotkamy się z Wami na parkiecie!',
    ],
    signature: ['Z miłością,', 'Ania i Paweł'],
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
      'Dwie złote obrączki na jasnej tkaninie (zdjęcie poglądowe)',
      '(max-width: 991px) 42vw, 20vw',
    ),
  },

  photoAlbum: {
    eyebrow: 'Nasz wspólny album',
    title: 'Zobaczmy ten dzień',
    accent: 'Waszymi oczami',
    lead: 'Uwieczniliście jakieś wyjątkowe chwile? Podzielcie się nimi z nami!',
    body: 'Stworzyliśmy wspólny album, do którego możecie dodawać zdjęcia i filmiki z naszego wesela.',
    buttonLabel: 'Dodaj zdjęcia z wesela',
    // WAŻNE: wklej tutaj link do swojego folderu Google Drive.
    url: 'https://drive.google.com/drive/folders/TWOJ_ID_FOLDERU',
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
      746,
      'Goście z zimnymi ogniami podczas weselnej zabawy (zdjęcie poglądowe)',
      '(max-width: 991px) 48vw, 22vw',
    ),
  },

  homeLocations: {
    eyebrow: 'Gdzie i kiedy',
    title: 'Miejsca, które staną się',
    accent: 'naszą historią',
    lead: 'Ceremonia, przyjęcie i wszystko pomiędzy. Sprawdźcie, gdzie będziemy świętować, i zaplanujcie z nami dojazd.',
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
      eyebrow: 'Ceremonia',
      name: 'Kościół Świętego Kazimierza w Pruszkowie',
      shortName: 'Kościół św. Kazimierza',
      address: null,
      timeLabel: 'Ceremonia',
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
      eyebrow: 'Przyjęcie',
      name: 'Hotel Boss',
      shortName: 'Hotel Boss',
      address: 'ul. Żwanowiecka 20, 04-849 Warszawa',
      timeLabel: 'Przyjęcie',
      time: null,
      details: null,
      image: buildImage(
        'location-hotel',
        [520, 840, 1100],
        1100,
        825,
        'Ogród przed wejściem do Hotelu Boss — podcień z napisem HOTEL BOSS, latarnie z kwiatami i stojaki na rowery',
        '(max-width: 1019px) 92vw, 32vw',
        '50% 50%',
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
      eyebrow: 'Lokalizacja',
      name: 'Stary Młyn',
      shortName: 'Stary Młyn',
      // Ten sam adres co Hotel Boss — Stary Młyn jest po drugiej stronie ulicy.
      address: 'ul. Żwanowiecka 20, 04-849 Warszawa',
      timeLabel: null,
      time: null,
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
      label: 'Przejazd z ceremonii na przyjęcie',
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
        subtitle:
          'Wszystko, co wydarzy się tego dnia — od pierwszych chwil w kościele po wspólną zabawę na parkiecie.',
        image: buildImage(
          'header-plan',
          [900, 1400, 2000],
          2000,
          1000,
          'Ślubna altana z bukietem kwiatów i zwiewną tkaniną',
          '100vw',
          '50% 48%',
        ),
      },
      intro: {
        eyebrow: 'Harmonogram',
        title: 'Nasz dzień krok po',
        accent: 'kroku',
        lead: 'Kolejność wydarzeń jest już znana. Godziny poszczególnych punktów uzupełnimy tutaj, gdy wszystko będzie dopięte na ostatni guzik.',
      },
      outro: 'Nie możemy się doczekać każdego z tych momentów — zwłaszcza tych spędzonych z Wami.',
    },

    menu: {
      hero: {
        eyebrow: 'Smaki wieczoru',
        title: 'Menu',
        accent: 'weselne',
        subtitle:
          'To, co znajdzie się na naszych stołach, wciąż się dopracowuje. Poniżej zebraliśmy kategorie — pełne menu pojawi się tutaj wkrótce.',
        image: buildImage(
          'header-menu',
          [900, 1400, 2000],
          2000,
          1000,
          'Elegancko nakryty stół weselny ze świecami i zielenią',
          '100vw',
          '50% 55%',
        ),
      },
      intro: {
        eyebrow: 'Karta dań',
        title: 'Smaki, które',
        accent: 'poznamy razem',
        lead: 'Każda część menu będzie mieć swoje miejsce przy naszym stole. Poniżej znajdziecie kategorie — konkretne dania i opisy dodamy, gdy ustalimy finalny wybór.',
      },
      emptyMessage: 'Szczegóły tej części menu pojawią się wkrótce.',
      footNote: 'Menu będziemy aktualizować na bieżąco, gdy tylko ustalimy ostatnie szczegóły.',
    },

    alcohols: {
      hero: {
        eyebrow: 'Na dobry nastrój',
        title: 'Alkohole',
        accent: 'na weselu',
        subtitle:
          'Wódki, wina, whisky, piwo i drinki — poznajcie kategorie trunków, które będą towarzyszyć nam podczas tego wyjątkowego wieczoru.',
        image: buildImage(
          'header-alcohols',
          [900, 1400, 2000],
          2000,
          1000,
          'Goście wznoszący toast kieliszkami musującego wina',
          '100vw',
          '50% 50%',
        ),
      },
      intro: {
        eyebrow: 'Karta trunków',
        title: 'Wybrane z myślą o',
        accent: 'wspólnym toaście',
        lead: 'Poniżej znajdziecie kategorie alkoholi, które pojawią się na weselu. Konkretne propozycje, opisy i zdjęcia uzupełnimy wkrótce.',
      },
      emptyMessage: 'Karta tej kategorii pojawi się wkrótce.',
      footNote:
        'Prosimy o odpowiedzialne świętowanie — karta trunków będzie na bieżąco uzupełniana.',
    },

    locations: {
      hero: {
        eyebrow: 'Jak do nas trafić',
        title: 'Lokalizacje',
        accent: 'naszego dnia',
        subtitle:
          'Miejsca, w których spotkamy się tego wyjątkowego dnia. Sprawdźcie mapy i zaplanujcie z nami dojazd.',
        image: buildImage(
          'header-locations',
          [900, 1400, 2000],
          2000,
          1000,
          'Trzymające się za ręce para młoda na tle zielonej łąki',
          '100vw',
          '50% 50%',
        ),
      },
      intro: {
        eyebrow: 'Lokalizacje',
        title: 'Zaplanujcie',
        accent: 'swoją drogę',
        lead: 'Ceremonia i przyjęcie czekają na Was w trzech miejscach. Wyznaczcie trasę na mapie, a poniżej znajdziecie szczegóły każdej lokalizacji.',
      },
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
      title: 'Ceremonia ślubna',
      description: 'Wymiana przysiąg i obrączek w kościele.',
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
   * Dodawaj pozycje w tablicy `items` każdej kategorii:
   *
   *   items: [
   *     {
   *       name: 'Nazwa trunku',
   *       description: 'Opcjonalny opis lub rocznik.', // opcjonalnie
   *       image: null, // lub buildImage(...) — opcjonalnie
   *     },
   *   ]
   */
  alcoholCategories: [
    {
      id: 'wodki',
      name: 'Wódki',
      note: 'Klasyka polskiego stołu.',
      icon: 'bottle',
      items: [],
    },
    {
      id: 'wina-biale',
      name: 'Wina białe',
      note: 'Lekkie i orzeźwiające.',
      icon: 'wine',
      items: [],
    },
    {
      id: 'wina-czerwone',
      name: 'Wina czerwone',
      note: 'Głębokie i aromatyczne.',
      icon: 'red-wine',
      items: [],
    },
    {
      id: 'wina-musujace',
      name: 'Wina musujące',
      note: 'Na toast i wyjątkowe momenty.',
      icon: 'sparkling',
      items: [],
    },
    {
      id: 'whisky',
      name: 'Whisky',
      note: 'Dla tych, którzy wolą coś mocniejszego.',
      icon: 'whisky',
      items: [],
    },
    {
      id: 'piwo',
      name: 'Piwo',
      note: 'Zimne, na każdą godzinę wieczoru.',
      icon: 'beer',
      items: [],
    },
    {
      id: 'drinki',
      name: 'Drinki i koktajle',
      note: 'Kolorowy akcent na parkiecie.',
      icon: 'cocktail',
      items: [],
    },
  ],

  seo: {
    home: {
      title: 'Ania & Paweł — bierzemy ślub',
      description:
        'Oficjalna strona ślubna Ani i Pawła. Plan dnia, menu, alkohole, lokalizacje, mapy dojazdu oraz wspólny album zdjęć z wesela.',
    },
    plan: {
      title: 'Plan wesela — Ania & Paweł',
      description:
        'Harmonogram dnia ślubu Ani i Pawła: ceremonia, przyjazd na salę, obiad, pierwszy taniec, zabawa, tort i oczepiny.',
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
        'Kościół Świętego Kazimierza w Pruszkowie, Hotel Boss i Stary Młyn — adresy, mapy i nawigacja na wesele Ani i Pawła.',
    },
    notFound: {
      title: 'Nie znaleziono strony — Ania & Paweł',
      description: 'Ta strona nie istnieje. Wróć na stronę główną wesela Ani i Pawła.',
    },
  },
};
