import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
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

  /** Klucz rozwiniętej pozycji (kategoria + nazwa); `null` gdy wszystko zwinięte. */
  protected readonly opened = signal<string | null>(null);

  protected itemKey(categoryId: string, itemName: string): string {
    return `${categoryId}|${itemName}`;
  }

  protected detailId(categoryId: string, index: number): string {
    return `alkohol-${categoryId}-${index}`;
  }

  protected toggle(categoryId: string, itemName: string, event?: Event): void {
    event?.stopPropagation();
    const key = this.itemKey(categoryId, itemName);
    this.opened.update((current) => (current === key ? null : key));
  }
}
