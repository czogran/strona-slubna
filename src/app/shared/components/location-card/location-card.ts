import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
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
} from '../../../core/utils/map.util';
import { WeddingLocation } from '../../../models/wedding.models';
import { IconComponent } from '../icon/icon';

/**
 * Karta pojedynczej lokalizacji: zdjęcie, najważniejsze informacje,
 * mini-mapa Google, przycisk nawigacji oraz przycisk "Pokaż na mapie".
 */
@Component({
  selector: 'app-location-card',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './location-card.html',
  styleUrl: './location-card.scss',
})
export class LocationCardComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly location = input.required<WeddingLocation>();
  readonly index = input(1);
  /** Szeroki, naprzemienny układ używany na podstronie Lokalizacje. */
  readonly wide = input(false);
  /** Odwraca kolejność zdjęcia i treści w układzie szerokim. */
  readonly flip = input(false);
  /** Emitowane po kliknięciu "Pokaż na mapie" — rodzic przewija do mapy. */
  readonly showOnMap = output<string>();

  protected readonly addressText = computed(() => getLocationAddressText(this.location()));
  protected readonly addressMissing = computed(() => isAddressMissing(this.location()));
  protected readonly timeText = computed(() => getLocationTimeText(this.location()));
  protected readonly timeMissing = computed(() => isTimeMissing(this.location()));
  protected readonly detailsText = computed(() => getLocationDetailsText(this.location()));
  protected readonly detailsMissing = computed(() => isDetailsMissing(this.location()));
  protected readonly websiteLabel = computed(
    () => this.location().websiteLabel?.trim() || 'Strona internetowa',
  );

  protected readonly directionsUrl = computed(() =>
    buildGoogleMapsDirectionsUrl(getLocationMapQuery(this.location())),
  );

  protected readonly mapUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      buildGoogleMapsEmbedUrl(getLocationMapQuery(this.location())),
    ),
  );

  protected readonly mapTitle = computed(() => `Mapa Google — ${this.location().name}`);

  protected onShowOnMap(): void {
    this.showOnMap.emit(this.location().id);
  }
}
