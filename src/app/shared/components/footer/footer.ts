import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { formatWeddingDate } from '../../../core/utils/date.util';
import { NAV_ITEMS } from '../../../data/navigation.data';
import { WEDDING_CONFIG } from '../../../data/wedding.config';
import { BotanicalSprigComponent } from '../botanical-sprig/botanical-sprig';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, RouterLinkActive, IconComponent, BotanicalSprigComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly config = WEDDING_CONFIG;
  protected readonly navItems = NAV_ITEMS;
  protected readonly weddingDate = formatWeddingDate(
    this.config.wedding.date,
    this.config.wedding.dateFallback,
  );
  protected readonly year = new Date().getFullYear();
}
