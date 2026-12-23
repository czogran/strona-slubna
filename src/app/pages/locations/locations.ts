import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { resolveWeddingRoutes } from '../../core/utils/map.util';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { LocationCardComponent } from '../../shared/components/location-card/location-card';
import { RouteLinksComponent } from '../../shared/components/route-links/route-links';
import { WeddingMapComponent } from '../../components/wedding-map/wedding-map';
import { IconComponent } from '../../shared/components/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-locations-page',
  imports: [
    PageHeroComponent,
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
export class LocationsPage {
  protected readonly page = WEDDING_CONFIG.pages.locations;
  protected readonly locations = WEDDING_CONFIG.locations;
  protected readonly routes = resolveWeddingRoutes(WEDDING_CONFIG.routes, WEDDING_CONFIG.locations);

  private readonly map = viewChild(WeddingMapComponent);

  protected showOnMap(id: string): void {
    this.map()?.select(id);
  }
}
