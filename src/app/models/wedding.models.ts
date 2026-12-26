export type SeoKey =
  'home' | 'plan' | 'menu' | 'alcohols' | 'locations' | 'photobooth' | 'notFound';

export type LocationKind = 'church' | 'reception' | 'venue';

export type TimelineIcon =
  'rings' | 'car' | 'sparkles' | 'dinner' | 'heart' | 'music' | 'cake' | 'crown';

export type AlcoholIcon =
  'bottle' | 'wine' | 'red-wine' | 'sparkling' | 'whisky' | 'beer' | 'cocktail';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'chevron-down'
  | 'close'
  | 'menu'
  | 'external'
  | 'pin'
  | 'clock'
  | 'calendar'
  | 'navigation'
  | 'camera'
  | 'map'
  | 'heart'
  | 'rings'
  | 'car'
  | 'sparkles'
  | 'dinner'
  | 'music'
  | 'cake'
  | 'crown'
  | 'church'
  | 'bottle'
  | 'wine'
  | 'red-wine'
  | 'sparkling'
  | 'whisky'
  | 'beer'
  | 'cocktail';

export interface ResponsiveImage {
  /** Adres obrazu używany jako wartość zapasowa. */
  src: string;
  /** Lista wariantów szerokości, np. "images/hero-960.webp 960w, ...". */
  srcset: string;
  /** Informacja dla przeglądarki, jaką szerokość zajmie obraz. */
  sizes: string;
  alt: string;
  width: number;
  height: number;
  /** Opcjonalne object-position, np. "50% 35%". */
  position?: string;
}

export interface NavItem {
  index: string;
  label: string;
  path: string;
  /** Opcjonalny fragment adresu (np. "album" → /#album). */
  fragment?: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
}

/** Opcjonalne wideo w tle nagłówka podstrony (wyciszone, zapętlone). */
export interface PageHeroVideo {
  /** Ścieżka do pliku MP4 (desktop/tablet). */
  src: string;
  /** Opcjonalny kadr pionowy na telefon (do 767 px). */
  srcMobile?: string | null;
  /** Obrazek poster wyświetlany przed załadowaniem wideo. */
  poster: string;
  /** Opcjonalny poster na telefon. */
  posterMobile?: string | null;
}

export interface PageHeroConfig {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  image: ResponsiveImage;
  /** Opcjonalny kadr na telefon (do 767 px); null → używany jest `image`. */
  imageMobile?: ResponsiveImage | null;
  /** Opcjonalne tło wideo zamiast zdjęcia (zdjęcie zostaje jako fallback). */
  video?: PageHeroVideo | null;
}

export interface WeddingLocation {
  id: string;
  kind: LocationKind;
  /** Krótka etykieta nad nazwą, np. "Msza". */
  eyebrow: string;
  name: string;
  /** Krótsza nazwa używana w panelu mapy. */
  shortName: string;
  address: string | null;
  /** Etykieta wiersza z godziną, np. "Msza". Null ukrywa wiersz. */
  timeLabel: string | null;
  time: string | null;
  /** Dodatkowy opis miejsca (np. notka o położeniu). Null ukrywa opis. */
  details: string | null;
  image: ResponsiveImage;
  /** Zapytanie kierowane do Google Maps (nawigacja i mapa). */
  mapQuery: string;
  ctaLabel: string;
  /** Adres strony internetowej miejsca (np. hotelu); null ukrywa link. */
  websiteUrl: string | null;
  /** Etykieta linku do strony miejsca; null → "Strona internetowa". */
  websiteLabel: string | null;
  /** Np. "Zdjęcie poglądowe" lub atrybucja zdjęcia — usuń po podmianie zdjęcia na własne. */
  photoNote: string | null;
}

/** Proponowana trasa między dwiema lokalizacjami (np. z kościoła na salę). */
export interface WeddingRoute {
  id: string;
  /** Krótki opis trasy, np. "Przejazd z ceremonii na przyjęcie". */
  label: string;
  /** Id lokalizacji początkowej (z tablicy locations). */
  originId: string;
  /** Id lokalizacji docelowej (z tablicy locations). */
  destinationId: string;
}

/** Trasa z rozwiązanymi nazwami lokalizacji i gotowym linkiem nawigacji. */
export interface ResolvedWeddingRoute extends WeddingRoute {
  originName: string;
  originShortName: string;
  destinationName: string;
  destinationShortName: string;
  url: string;
}

export interface HeroConfig {
  eyebrow: string;
  ctaLabel: string;
  scrollLabel: string;
  image: ResponsiveImage;
  imageMobile: ResponsiveImage;
}

export interface WelcomeConfig {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  paragraphs: string[];
  signature: string[];
  image: ResponsiveImage;
  detailImage: ResponsiveImage;
}

export interface PhotoAlbumConfig {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  body: string;
  buttonLabel: string;
  /** Link do wspólnego folderu Google Drive. Gdy null, wyświetla się placeholder. */
  url: string | null;
  /** Tekst placeholdera wyświetlany, gdy url jest pusty/null. */
  placeholder: string;
  note: string;
  image: ResponsiveImage;
  secondaryImage: ResponsiveImage;
}

export interface TimelineEvent {
  id: string;
  /** Godzina w formacie "15:00". Null oznacza brak ustalonej godziny. */
  time: string | null;
  title: string;
  description: string | null;
  icon: TimelineIcon;
}

export interface MenuItem {
  name: string;
  description?: string | null;
  image?: ResponsiveImage | null;
}

export interface MenuCategory {
  id: string;
  name: string;
  note: string;
  items: MenuItem[];
}

export interface AlcoholItem {
  name: string;
  /** Rodzaj / dodatkowy opis, np. "Białe półwytrawne". */
  description?: string | null;
  /** Liczba butelek, np. 2. */
  quantity?: number | null;
  /** Krótki opis smaku / charakteru — pokazywany po najechaniu i po kliknięciu pozycji. */
  info?: string | null;
  image?: ResponsiveImage | null;
}

export interface AlcoholCategory {
  id: string;
  name: string;
  icon: AlcoholIcon;
  items: AlcoholItem[];
}

export interface SeoPageConfig {
  title: string;
  description: string;
}

export interface WeddingConfig {
  site: {
    name: string;
    /** Adres publikacji strony — używany w SEO, canonical, Open Graph i sitemap. */
    siteUrl: string;
    /** Ścieżka do obrazka udostępnianego w social media (w /public). */
    ogImage: string;
  };
  couple: {
    firstName: string;
    secondName: string;
  };
  wedding: {
    /** Data w formacie ISO, np. "2027-06-12T15:00:00". Null pokazuje tekst zapasowy. */
    date: string | null;
    dateFallback: string;
    city: string;
  };
  hero: HeroConfig;
  welcome: WelcomeConfig;
  photoAlbum: PhotoAlbumConfig;
  locations: WeddingLocation[];
  routes: WeddingRoute[];
  pages: {
    plan: {
      hero: PageHeroConfig;
      intro: {
        eyebrow: string;
        title: string;
        accent: string;
        lead: string;
      };
      outro: string;
    };
    menu: {
      hero: PageHeroConfig;
      intro: SectionIntro;
      emptyMessage: string;
      footNote: string;
    };
    alcohols: {
      hero: PageHeroConfig;
      intro: SectionIntro;
      emptyMessage: string;
    };
    locations: {
      hero: PageHeroConfig;
      intro: SectionIntro;
    };
    photobooth: {
      eyebrow: string;
      title: string;
      accent: string;
      /** Krótki tekst placeholdera pod tytułem. */
      text: string;
    };
    notFound: {
      eyebrow: string;
      title: string;
      accent: string;
      text: string;
      ctaLabel: string;
    };
  };
  schedule: TimelineEvent[];
  menuCategories: MenuCategory[];
  alcoholCategories: AlcoholCategory[];
  seo: Record<SeoKey, SeoPageConfig>;
}
