import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PageHeroConfig } from '../../../models/wedding.models';
import { BotanicalSprigComponent } from '../botanical-sprig/botanical-sprig';

/**
 * Panoramiczny nagłówek podstron: zdjęcie w tle, przyciemnienie, eyebrow,
 * dwuczęściowy tytuł oraz krótki wstęp.
 */
@Component({
  selector: 'app-page-hero',
  imports: [BotanicalSprigComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-hero" [attr.aria-labelledby]="headingId">
      <div class="page-hero__media">
        <picture>
          @if (config().imageMobile; as mobile) {
            <source
              media="(max-width: 767px)"
              [attr.srcset]="mobile.srcset"
              [attr.sizes]="mobile.sizes"
            />
          }
          <img
            [src]="config().image.src"
            [attr.srcset]="config().image.srcset"
            [attr.sizes]="config().image.sizes"
            [attr.width]="config().image.width"
            [attr.height]="config().image.height"
            [attr.alt]="config().image.alt"
            [style.object-position]="config().image.position || '50% 50%'"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div class="page-hero__veil" aria-hidden="true"></div>

      <div class="container page-hero__inner">
        <div class="page-hero__decor" aria-hidden="true">
          <app-botanical-sprig variant="arch" [size]="170" />
        </div>
        <span class="eyebrow eyebrow--center page-hero__eyebrow">{{ config().eyebrow }}</span>
        <h1 class="page-hero__title" [id]="headingId">
          {{ config().title }}
          <span class="page-hero__accent">{{ config().accent }}</span>
        </h1>
        <p class="page-hero__subtitle">{{ config().subtitle }}</p>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .page-hero {
      position: relative;
      display: flex;
      align-items: flex-end;
      min-height: clamp(460px, 64vh, 640px);
      padding-top: calc(var(--header-height) + 28px);
      padding-bottom: clamp(48px, 7vw, 88px);
      overflow: hidden;
      background: var(--forest);
      color: var(--paper);
      isolation: isolate;
    }

    .page-hero__media {
      position: absolute;
      inset: 0;
      z-index: -2;
    }

    .page-hero__media picture {
      display: block;
      width: 100%;
      height: 100%;
    }

    .page-hero__media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      animation: hero-drift 18s var(--ease) both;
    }

    @keyframes hero-drift {
      from {
        transform: scale(1.08);
      }
      to {
        transform: scale(1);
      }
    }

    .page-hero__veil {
      position: absolute;
      inset: 0;
      z-index: -1;
      background:
        linear-gradient(
          180deg,
          rgba(20, 25, 21, 0.62) 0%,
          rgba(20, 25, 21, 0.28) 36%,
          rgba(20, 25, 21, 0.78) 100%
        ),
        linear-gradient(90deg, rgba(20, 25, 21, 0.42) 0%, rgba(20, 25, 21, 0.08) 60%);
    }

    .page-hero__inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      text-align: center;
    }

    .page-hero__decor {
      margin-bottom: -6px;
      color: var(--gold-soft);
      opacity: 0.9;
    }

    .page-hero__eyebrow {
      color: var(--gold-soft);
    }

    .page-hero__title {
      max-width: 20ch;
      font-size: clamp(2.9rem, 7vw, 5.4rem);
      font-weight: 500;
      color: var(--paper);
      text-shadow: 0 2px 30px rgba(15, 19, 16, 0.35);
    }

    .page-hero__accent {
      display: inline;
      margin-left: 0.18em;
      font-style: italic;
      font-weight: 400;
      color: var(--gold-soft);
    }

    .page-hero__subtitle {
      max-width: 56ch;
      font-size: clamp(0.98rem, 1.3vw, 1.08rem);
      line-height: 1.8;
      color: rgba(247, 243, 236, 0.86);
    }

    @media (max-width: 575px) {
      .page-hero {
        min-height: 520px;
      }

      .page-hero__title {
        font-size: clamp(2.5rem, 12vw, 3.4rem);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .page-hero__media img {
        animation: none;
      }
    }
  `,
})
export class PageHeroComponent {
  readonly config = input.required<PageHeroConfig>();
  protected readonly headingId = `page-title-${Math.random().toString(36).slice(2, 8)}`;
}
