import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { IconComponent } from '../../shared/components/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-alcohols-page',
  imports: [PageHeroComponent, SectionTitleComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './alcohols.html',
  styleUrl: './alcohols.scss',
})
export class AlcoholsPage {
  protected readonly page = WEDDING_CONFIG.pages.alcohols;
  protected readonly categories = WEDDING_CONFIG.alcoholCategories;
}
