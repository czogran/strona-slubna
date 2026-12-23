import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-welcome',
  imports: [SectionTitleComponent, BotanicalSprigComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class WelcomeComponent {
  protected readonly welcome = WEDDING_CONFIG.welcome;
}
