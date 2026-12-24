import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { isNavItemActive, NAV_ITEMS } from '../../../data/navigation.data';
import { WEDDING_CONFIG } from '../../../data/wedding.config';
import { formatWeddingDate } from '../../../core/utils/date.util';
import { NavItem } from '../../../models/wedding.models';
import { IconComponent } from '../icon/icon';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-header',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly toggleRef = viewChild<ElementRef<HTMLButtonElement>>('toggleButton');
  private readonly drawerRef = viewChild<ElementRef<HTMLElement>>('drawer');

  protected readonly config = WEDDING_CONFIG;
  protected readonly navItems = NAV_ITEMS;
  protected readonly weddingDate = formatWeddingDate(
    this.config.wedding.date,
    this.config.wedding.dateFallback,
  );

  protected readonly isHome = signal(this.checkIsHome(this.router.url));
  private readonly currentUrl = signal(this.router.url);
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  /** Nagłówek jest jednolity na podstronach, po przewinięciu na stronie głównej oraz przy otwartym menu. */
  protected readonly solid = computed(() => !this.isHome() || this.scrolled() || this.menuOpen());

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        this.isHome.set(this.checkIsHome(event.urlAfterRedirects));
        this.currentUrl.set(event.urlAfterRedirects);
        this.scrolled.set(this.isTopScrolled());
        this.closeMenu(false);
      });

    this.scrolled.set(this.isTopScrolled());
  }

  protected isActive(item: NavItem): boolean {
    return isNavItemActive(item, this.currentUrl());
  }

  protected toggleMenu(): void {
    this.menuOpen() ? this.closeMenu() : this.openMenu();
  }

  protected openMenu(): void {
    if (this.menuOpen()) {
      return;
    }

    this.menuOpen.set(true);
    this.document.body.classList.add('is-locked');
    // Poczekaj na wyrenderowanie panelu, zanim przeniesiemy fokus do pierwszego linku.
    setTimeout(() => {
      if (!this.menuOpen()) {
        return;
      }
      const firstLink =
        this.drawerRef()?.nativeElement.querySelector<HTMLElement>('a[href], button');
      firstLink?.focus({ preventScroll: true });
    }, 50);
  }

  protected closeMenu(restoreFocus = true): void {
    if (!this.menuOpen()) {
      return;
    }

    this.menuOpen.set(false);
    this.document.body.classList.remove('is-locked');

    if (restoreFocus) {
      this.toggleRef()?.nativeElement.focus({ preventScroll: true });
    }
  }

  @HostListener('window:scroll', [])
  protected onWindowScroll(): void {
    this.scrolled.set(this.isTopScrolled());
  }

  @HostListener('document:keydown', ['$event'])
  protected onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.menuOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeMenu();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const focusables = this.getOpenMenuFocusables();

    if (focusables.length === 0) {
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.document.activeElement as HTMLElement | null;

    if (event.shiftKey && (active === first || !focusables.includes(active as HTMLElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private getOpenMenuFocusables(): HTMLElement[] {
    const toggle = this.toggleRef()?.nativeElement;
    const drawer = this.drawerRef()?.nativeElement;
    const drawerFocusables = drawer
      ? Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];

    return toggle ? [toggle, ...drawerFocusables] : drawerFocusables;
  }

  private checkIsHome(url: string): boolean {
    const path = url.split(/[?#]/)[0];
    return path === '/' || path === '';
  }

  private isTopScrolled(): boolean {
    return (this.document.defaultView?.scrollY ?? 0) > 32;
  }
}
