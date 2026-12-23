import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatWeddingDate } from '../../core/utils/date.util';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { IconComponent } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, IconComponent, BotanicalSprigComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  protected readonly config = WEDDING_CONFIG;
  protected readonly weddingDate = formatWeddingDate(
    this.config.wedding.date,
    this.config.wedding.dateFallback,
  );
}
