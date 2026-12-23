import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsRouteEmbedUrl,
  getLocationAddressText,
  getLocationDetailsText,
  getLocationMapQuery,
  getLocationTimeText,
  isAddressMissing,
  isDetailsMissing,
  isTimeMissing,
} from '../../core/utils/map.util';
import { ResolvedWeddingRoute, WeddingLocation } from '../../models/wedding.models';
import { IconComponent } from '../../shared/components/icon/icon';

/** Pojedynczy widok mapy: trasa dojazdu albo szczegóły lokalizacji. */
type MapView =
  | {
      kind: 'route';
      key: string;
      route: ResolvedWeddingRoute;
      origin: WeddingLocation | null;
      destination: WeddingLocation | null;
    }
  | { kind: 'location'; key: string; location: WeddingLocation };

/**
 * Duża, interaktywna mapa z zakładkami. Gdy zdefiniowano trasy dojazdu, pierwsza zakładka
 * ("Dojazd") jest domyślna i pokazuje wyznaczoną trasę między miejscami. Pozostałe zakładki
 * prezentują szczegóły i mapę pojedynczych lokalizacji.
 */
@Component({
  selector: 'app-wedding-map',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './wedding-map.html',
  styleUrl: './wedding-map.scss',
})
export class WeddingMapComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly locations = input.required<WeddingLocation[]>();
  /** Proponowane trasy dojazdu; pierwsza z nich jest domyślnym widokiem mapy. */
  readonly routes = input<ResolvedWeddingRoute[]>([]);
  /** Opcjonalny początek ID (np. "mapa") dla kotwic i atrybutów ARIA. */
  readonly idPrefix = input('mapa');

  /** Klucz aktywnego widoku (trasa albo lokalizacja); null = widok domyślny. */
  protected readonly selectedKey = signal<string | null>(null);

  protected readonly views = computed<MapView[]>(() => {
    const locations = this.locations();
    const routeViews: MapView[] = this.routes().map((route) => ({
      kind: 'route',
      key: this.routeKey(route.id),
      route,
      origin: locations.find((loc) => loc.id === route.originId) ?? null,
      destination: locations.find((loc) => loc.id === route.destinationId) ?? null,
    }));
    const locationViews: MapView[] = locations.map((location) => ({
      kind: 'location',
      key: location.id,
      location,
    }));

    return [...routeViews, ...locationViews];
  });

  protected readonly activeView = computed<MapView | null>(() => {
    const views = this.views();
    const key = this.selectedKey();
    return views.find((view) => view.key === key) ?? views[0] ?? null;
  });

  protected readonly activeRoute = computed(() => {
    const view = this.activeView();
    return view?.kind === 'route' ? view : null;
  });

  protected readonly activeLocation = computed<WeddingLocation | null>(() => {
    const view = this.activeView();
    return view?.kind === 'location' ? view.location : null;
  });

  protected readonly addressText = computed(() => {
    const loc = this.activeLocation();
    return loc ? getLocationAddressText(loc) : '';
  });
  protected readonly addressMissing = computed(() => {
    const loc = this.activeLocation();
    return loc ? isAddressMissing(loc) : false;
  });
  protected readonly timeText = computed(() => {
    const loc = this.activeLocation();
    return loc ? getLocationTimeText(loc) : null;
  });
  protected readonly timeMissing = computed(() => {
    const loc = this.activeLocation();
    return loc ? isTimeMissing(loc) : false;
  });
  protected readonly detailsText = computed(() => {
    const loc = this.activeLocation();
    return loc ? getLocationDetailsText(loc) : null;
  });
  protected readonly detailsMissing = computed(() => {
    const loc = this.activeLocation();
    return loc ? isDetailsMissing(loc) : false;
  });

  protected readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const loc = this.activeLocation();
    return loc
      ? this.sanitizer.bypassSecurityTrustResourceUrl(
          buildGoogleMapsEmbedUrl(getLocationMapQuery(loc)),
        )
      : null;
  });

  protected readonly directionsUrl = computed(() => {
    const loc = this.activeLocation();
    return loc ? buildGoogleMapsDirectionsUrl(getLocationMapQuery(loc)) : '#';
  });

  protected readonly mapTitle = computed(() => {
    const loc = this.activeLocation();
    return loc ? `Mapa Google — ${loc.name}` : 'Mapa lokalizacji';
  });

  protected readonly routeMapUrl = computed<SafeResourceUrl | null>(() => {
    const view = this.activeRoute();
    if (!view) {
      return null;
    }

    const origin = view.origin ? getLocationMapQuery(view.origin) : view.route.originName;
    const destination = view.destination
      ? getLocationMapQuery(view.destination)
      : view.route.destinationName;

    return this.sanitizer.bypassSecurityTrustResourceUrl(
      buildGoogleMapsRouteEmbedUrl(origin, destination),
    );
  });

  protected readonly routeMapTitle = computed(() => {
    const view = this.activeRoute();
    return view
      ? `Mapa Google — trasa z ${view.route.originName} do ${view.route.destinationName}`
      : 'Mapa Google — trasa dojazdu';
  });

  protected readonly routeOriginText = computed(() => {
    const view = this.activeRoute();
    if (!view) {
      return '';
    }
    const address = view.origin?.address?.trim();
    return address ? `${view.route.originName}, ${address}` : view.route.originName;
  });

  protected readonly routeDestinationText = computed(() => {
    const view = this.activeRoute();
    if (!view) {
      return '';
    }
    const address = view.destination?.address?.trim();
    return address ? `${view.route.destinationName}, ${address}` : view.route.destinationName;
  });

  /** Programowo wybiera lokalizację i przewija do mapy (używane przez karty lokalizacji). */
  select(id: string, scroll = true): void {
    const exists = this.locations().some((loc) => loc.id === id);
    if (!exists) {
      return;
    }

    this.selectedKey.set(id);

    if (scroll) {
      this.scrollToMap();
    }
  }

  protected selectRoute(id: string, scroll = true): void {
    const exists = this.routes().some((route) => route.id === id);
    if (!exists) {
      return;
    }

    this.selectedKey.set(this.routeKey(id));

    if (scroll) {
      this.scrollToMap();
    }
  }

  protected onTabKeydown(event: KeyboardEvent): void {
    const views = this.views();
    if (views.length === 0) {
      return;
    }

    const current = this.activeView();
    const index = current ? views.findIndex((view) => view.key === current.key) : 0;
    let nextIndex = index;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % views.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + views.length) % views.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = views.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const next = views[nextIndex];
    this.selectedKey.set(next.key);

    const tab = this.host.nativeElement.querySelector<HTMLButtonElement>(
      `#${this.tabId(next.key)}`,
    );
    tab?.focus();
  }

  protected routeKey(routeId: string): string {
    return `route:${routeId}`;
  }

  protected tabId(viewKey: string): string {
    return `${this.idPrefix()}-tab-${viewKey.replace(':', '-')}`;
  }

  protected panelId(viewKey: string): string {
    return `${this.idPrefix()}-panel-${viewKey.replace(':', '-')}`;
  }

  private scrollToMap(): void {
    const map = this.host.nativeElement.querySelector<HTMLElement>('.wedding-map');
    map?.scrollIntoView({
      behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  private prefersReducedMotion(): boolean {
    return globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }
}
