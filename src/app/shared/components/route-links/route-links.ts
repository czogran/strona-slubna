import { ChangeDetectionStrategy, Component } from '@angular/core';
import { resolveWeddingRoutes } from '../../../core/utils/map.util';
import { WEDDING_CONFIG } from '../../../data/wedding.config';
import { IconComponent } from '../icon/icon';

/**
 * Lista proponowanych tras między lokalizacjami (np. z kościoła na salę).
 * Każda trasa otwiera Google Maps z ustawionym punktem startowym i docelowym.
 */
@Component({
  selector: 'app-route-links',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './route-links.html',
  styleUrl: './route-links.scss',
})
export class RouteLinksComponent {
  protected readonly routes = resolveWeddingRoutes(
    WEDDING_CONFIG.routes,
    WEDDING_CONFIG.locations,
  );
}
