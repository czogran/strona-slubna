import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { formatWeddingDate } from '../../../core/utils/date.util';
import { isNavItemActive, NAV_ITEMS } from '../../../data/navigation.data';
import { WEDDING_CONFIG } from '../../../data/wedding.config';
import { BotanicalSprigComponent } from '../botanical-sprig/botanical-sprig';
import { NavItem } from '../../../models/wedding.models';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, IconComponent, BotanicalSprigComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly currentUrl = signal(this.router.url);

  protected readonly config = WEDDING_CONFIG;
  protected readonly navItems = NAV_ITEMS;
  protected readonly weddingDate = formatWeddingDate(
    this.config.wedding.date,
    this.config.wedding.dateFallback,
  );
  protected readonly year = new Date().getFullYear();

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));
  }

  protected isActive(item: NavItem): boolean {
    return isNavItemActive(item, this.currentUrl());
  }
}
