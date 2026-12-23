import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { resolveWeddingRoutes } from '../../core/utils/map.util';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { IconComponent } from '../../shared/components/icon/icon';
import { LocationCardComponent } from '../../shared/components/location-card/location-card';
import { RouteLinksComponent } from '../../shared/components/route-links/route-links';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { WeddingMapComponent } from '../wedding-map/wedding-map';

/**
 * Sekcja lokalizacji na stronie głównej: wprowadzenie, karty trzech miejsc
 * oraz duża interaktywna mapa, do której przewija przycisk "Pokaż na mapie".
 */
@Component({
  selector: 'app-locations',
  imports: [
    RouterLink,
    SectionTitleComponent,
    LocationCardComponent,
    RouteLinksComponent,
    WeddingMapComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './locations.html',
  styleUrl: './locations.scss',
})
export class LocationsComponent {
  protected readonly intro = WEDDING_CONFIG.homeLocations;
  protected readonly locations = WEDDING_CONFIG.locations;
  protected readonly routes = resolveWeddingRoutes(WEDDING_CONFIG.routes, WEDDING_CONFIG.locations);

  private readonly map = viewChild(WeddingMapComponent);

  protected showOnMap(id: string): void {
    this.map()?.select(id);
  }
}
