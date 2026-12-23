import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { IconComponent } from '../../shared/components/icon/icon';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-photo-album',
  imports: [SectionTitleComponent, BotanicalSprigComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-album.html',
  styleUrl: './photo-album.scss',
})
export class PhotoAlbumComponent {
  protected readonly album = WEDDING_CONFIG.photoAlbum;
}
