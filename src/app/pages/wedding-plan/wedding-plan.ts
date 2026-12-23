import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { TimelineComponent } from '../../components/timeline/timeline';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { formatWeddingDate } from '../../core/utils/date.util';
import { IconComponent } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-wedding-plan-page',
  imports: [
    PageHeroComponent,
    SectionTitleComponent,
    TimelineComponent,
    BotanicalSprigComponent,
    RevealDirective,
    IconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './wedding-plan.html',
  styleUrl: './wedding-plan.scss',
})
export class WeddingPlanPage {
  protected readonly page = WEDDING_CONFIG.pages.plan;
  protected readonly schedule = WEDDING_CONFIG.schedule;
  protected readonly weddingDate = formatWeddingDate(
    WEDDING_CONFIG.wedding.date,
    WEDDING_CONFIG.wedding.dateFallback,
  );
  protected readonly city = WEDDING_CONFIG.wedding.city;
}
