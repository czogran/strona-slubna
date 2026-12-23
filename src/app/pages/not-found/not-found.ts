import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WEDDING_CONFIG } from '../../data/wedding.config';
import { BotanicalSprigComponent } from '../../shared/components/botanical-sprig/botanical-sprig';
import { IconComponent } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, BotanicalSprigComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="not-found grain" aria-labelledby="not-found-title">
      <div class="not-found__decor" aria-hidden="true">
        <app-botanical-sprig variant="branch" [size]="260" />
      </div>
      <div class="container not-found__inner">
        <span class="not-found__code" aria-hidden="true">404</span>
        <span class="eyebrow eyebrow--center">{{ page.eyebrow }}</span>
        <h1 id="not-found-title" class="not-found__title">
          {{ page.title }}
          <span class="accent">{{ page.accent }}</span>
        </h1>
        <p class="not-found__text">{{ page.text }}</p>
        <a class="btn btn--gold" routerLink="/">
          <app-icon name="arrow-right" [size]="16" />
          {{ page.ctaLabel }}
        </a>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .not-found {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 78vh;
      padding: calc(var(--header-height) + 72px) 0 var(--section);
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 30%, rgba(201, 143, 124, 0.14), transparent 44%), var(--ivory);
    }

    .not-found__decor {
      position: absolute;
      right: -30px;
      bottom: -40px;
      color: var(--gold);
      opacity: 0.24;
      transform: rotate(-20deg);
      pointer-events: none;
    }

    .not-found__inner {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      text-align: center;
    }

    .not-found__code {
      font-family: var(--font-display);
      font-size: clamp(5.5rem, 18vw, 11rem);
      font-weight: 300;
      font-style: italic;
      line-height: 0.9;
      color: transparent;
      -webkit-text-stroke: 1px rgba(201, 143, 124, 0.55);
      letter-spacing: -0.02em;
    }

    .not-found__title {
      max-width: 18ch;
      font-size: clamp(2.1rem, 4.6vw, 3.6rem);
      font-weight: 500;
    }

    .not-found__title .accent {
      display: inline;
      margin-left: 0.18em;
      font-style: italic;
      font-weight: 400;
      color: var(--gold-ink);
    }

    .not-found__text {
      max-width: 50ch;
      font-size: 1rem;
      line-height: 1.85;
      color: var(--stone);
    }

    .not-found .btn {
      margin-top: 10px;
    }

    .not-found .btn app-icon {
      order: 2;
    }
  `,
})
export class NotFoundPage {
  protected readonly page = WEDDING_CONFIG.pages.notFound;
}
