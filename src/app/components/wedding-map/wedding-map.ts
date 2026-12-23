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
  getLocationAddressText,
  getLocationDetailsText,
  getLocationMapQuery,
  getLocationTimeText,
  isAddressMissing,
  isDetailsMissing,
  isTimeMissing,
} from '../../core/utils/map.util';
import { WeddingLocation } from '../../models/wedding.models';
import { IconComponent } from '../../shared/components/icon/icon';

/**
 * Duża, interaktywna mapa z zakładkami lokalizacji.
 * Wybór zakładki zmienia panel szczegółów oraz osadzoną mapę Google.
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
  /** Opcjonalny początek ID (np. "mapa") dla kotwic i atrybutów ARIA. */
  readonly idPrefix = input('mapa');

  protected readonly selectedId = signal<string | null>(null);

  protected readonly active = computed<WeddingLocation | null>(() => {
    const list = this.locations();
    return list.find((loc) => loc.id === this.selectedId()) ?? list[0] ?? null;
  });

  protected readonly addressText = computed(() => {
    const loc = this.active();
    return loc ? getLocationAddressText(loc) : '';
  });
  protected readonly addressMissing = computed(() => {
    const loc = this.active();
    return loc ? isAddressMissing(loc) : false;
  });
  protected readonly timeText = computed(() => {
    const loc = this.active();
    return loc ? getLocationTimeText(loc) : null;
  });
  protected readonly timeMissing = computed(() => {
    const loc = this.active();
    return loc ? isTimeMissing(loc) : false;
  });
  protected readonly detailsText = computed(() => {
    const loc = this.active();
    return loc ? getLocationDetailsText(loc) : null;
  });
  protected readonly detailsMissing = computed(() => {
    const loc = this.active();
    return loc ? isDetailsMissing(loc) : false;
  });

  protected readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const loc = this.active();
    return loc
      ? this.sanitizer.bypassSecurityTrustResourceUrl(
          buildGoogleMapsEmbedUrl(getLocationMapQuery(loc)),
        )
      : null;
  });

  protected readonly directionsUrl = computed(() => {
    const loc = this.active();
    return loc ? buildGoogleMapsDirectionsUrl(getLocationMapQuery(loc)) : '#';
  });

  protected readonly mapTitle = computed(() => {
    const loc = this.active();
    return loc ? `Mapa Google — ${loc.name}` : 'Mapa lokalizacji';
  });

  /** Programowo wybiera lokalizację i przewija do mapy (używane przez karty lokalizacji). */
  select(id: string, scroll = true): void {
    const exists = this.locations().some((loc) => loc.id === id);
    if (!exists) {
      return;
    }

    this.selectedId.set(id);

    if (scroll) {
      const map = this.host.nativeElement.querySelector<HTMLElement>('.wedding-map');
      map?.scrollIntoView({
        behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  protected onTabKeydown(event: KeyboardEvent): void {
    const list = this.locations();
    if (list.length === 0) {
      return;
    }

    const current = this.active();
    const index = current ? list.findIndex((loc) => loc.id === current.id) : 0;
    let nextIndex = index;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % list.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + list.length) % list.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = list.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const next = list[nextIndex];
    this.selectedId.set(next.id);

    const tab = this.host.nativeElement.querySelector<HTMLButtonElement>(`#${this.tabId(next.id)}`);
    tab?.focus();
  }

  protected tabId(locationId: string): string {
    return `${this.idPrefix()}-tab-${locationId}`;
  }

  protected panelId(locationId: string): string {
    return `${this.idPrefix()}-panel-${locationId}`;
  }

  private prefersReducedMotion(): boolean {
    return globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }
}
