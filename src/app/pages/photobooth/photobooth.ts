import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-photobooth-page',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photobooth.html',
  styleUrl: './photobooth.scss',
})
export class PhotoboothPage {
  protected readonly page = WEDDING_CONFIG.pages.photobooth;
}
