import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { IconComponent } from '../../shared/components/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-menu-page',
  imports: [
    PageHeroComponent,
    SectionTitleComponent,
    BotanicalSprigComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class MenuPage {
  protected readonly page = WEDDING_CONFIG.pages.menu;
  protected readonly categories = WEDDING_CONFIG.menuCategories;
}
