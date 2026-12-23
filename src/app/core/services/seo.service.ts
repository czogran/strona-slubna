import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { SeoKey } from '../../models/wedding.models';

/**
 * Aktualizuje tytuł, opis, Open Graph i canonical po każdej nawigacji.
 * Dzięki temu każda podstrona ma własne, poprawne metadane SEO.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.updateMetadata());
  }

  private updateMetadata(): void {
    const config = WEDDING_CONFIG;
    const page = this.getCurrentPage();
    const path = this.router.url.split(/[?#]/)[0] || '/';
    const canonicalUrl = `${config.site.siteUrl.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
    const imageUrl = `${config.site.siteUrl.replace(/\/$/, '')}${config.site.ogImage}`;

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });

    this.setCanonicalUrl(canonicalUrl);
  }

  private getCurrentPage() {
    let route = this.router.routerState.snapshot.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    const key = (route.data['seo'] as SeoKey | undefined) ?? 'home';
    return WEDDING_CONFIG.seo[key] ?? WEDDING_CONFIG.seo.home;
  }

  private setCanonicalUrl(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }
}
