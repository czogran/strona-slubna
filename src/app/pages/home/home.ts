import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { WelcomeComponent } from '../../components/welcome/welcome';
import { PhotoAlbumComponent } from '../../components/photo-album/photo-album';
import { LocationsComponent } from '../../components/locations/locations';

@Component({
  selector: 'app-home-page',
  imports: [HeroComponent, WelcomeComponent, PhotoAlbumComponent, LocationsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-welcome />
    <app-photo-album />
    <app-locations />
  `,
})
export class HomePage {}
