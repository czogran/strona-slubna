import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TimelineEvent } from '../../models/wedding.models';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { IconComponent } from '../../shared/components/icon/icon';

/**
 * Elegancka, naprzemienna oś czasu. Na węższych ekranach układa się
 * w pionową listę z linią po lewej stronie.
 */
@Component({
  selector: 'app-timeline',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="timeline">
      @for (event of events(); track event.id; let i = $index) {
        <li
          class="timeline__item"
          [class.timeline__item--right]="i % 2 === 1"
          appReveal
          [appRevealDelay]="(i % 2) * 90"
        >
          <div class="timeline__time" [class.is-missing]="!event.time">
            <app-icon name="clock" [size]="15" />
            <span>{{ event.time || timeFallback() }}</span>
          </div>

          <div class="timeline__marker" aria-hidden="true">
            <app-icon [name]="event.icon" [size]="20" />
          </div>

          <div class="timeline__card">
            <span class="timeline__step">Punkt {{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</span>
            <h3 class="timeline__title">{{ event.title }}</h3>
            @if (event.description) {
              <p class="timeline__desc">{{ event.description }}</p>
            }
          </div>
        </li>
      }
    </ol>
  `,
  styles: `
    :host {
      display: block;
    }

    .timeline {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: clamp(18px, 2.4vw, 28px);
      max-width: 1040px;
      margin-inline: auto;
    }

    .timeline::before {
      content: '';
      position: absolute;
      top: 12px;
      bottom: 12px;
      left: 21px;
      width: 1px;
      background: linear-gradient(
        180deg,
        transparent 0%,
        var(--sand-deep) 4%,
        var(--gold) 50%,
        var(--sand-deep) 96%,
        transparent 100%
      );
      opacity: 0.75;
    }

    .timeline__item {
      position: relative;
      display: grid;
      grid-template-columns: 44px minmax(0, 1fr);
      grid-template-areas:
        'marker time'
        'marker card';
      column-gap: 18px;
      row-gap: 8px;
      align-items: start;
    }

    .timeline__time {
      grid-area: time;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      justify-self: start;
      padding-top: 4px;
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      line-height: 1.2;
      color: var(--espresso);
    }

    .timeline__time app-icon {
      color: var(--gold-ink);
    }

    .timeline__time.is-missing {
      font-family: var(--font-body);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--stone);
      padding-top: 8px;
    }

    .timeline__marker {
      grid-area: marker;
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border: 1px solid rgba(201, 143, 124, 0.55);
      border-radius: 50%;
      background: var(--paper);
      color: var(--gold-ink);
      box-shadow:
        0 0 0 6px var(--ivory),
        0 10px 22px -14px rgba(43, 39, 34, 0.4);
      transition:
        background-color 0.4s var(--ease),
        color 0.4s var(--ease),
        transform 0.4s var(--ease);
    }

    .timeline__item:hover .timeline__marker {
      background: var(--forest);
      border-color: var(--forest);
      color: var(--gold-soft);
      transform: scale(1.06);
    }

    .timeline__card {
      grid-area: card;
      padding: 18px 20px 20px;
      border: 1px solid var(--line);
      border-radius: 6px;
      background: var(--paper);
      box-shadow: 0 1px 0 rgba(43, 39, 34, 0.02);
      transition:
        border-color 0.4s var(--ease),
        box-shadow 0.4s var(--ease),
        transform 0.4s var(--ease);
    }

    .timeline__item:hover .timeline__card {
      border-color: rgba(201, 143, 124, 0.42);
      box-shadow: 0 24px 44px -32px rgba(43, 39, 34, 0.4);
      transform: translateY(-2px);
    }

    .timeline__step {
      display: block;
      margin-bottom: 8px;
      font-size: 0.6rem;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--gold-ink);
    }

    .timeline__title {
      font-size: clamp(1.4rem, 2vw, 1.7rem);
      font-weight: 600;
      line-height: 1.15;
      color: var(--espresso);
    }

    .timeline__desc {
      margin-top: 8px;
      font-size: 0.9rem;
      line-height: 1.75;
      color: var(--stone);
    }

    @media (min-width: 900px) {
      .timeline {
        gap: 8px;
      }

      .timeline::before {
        left: 50%;
        transform: translateX(-0.5px);
      }

      .timeline__item {
        grid-template-columns: minmax(0, 1fr) 96px minmax(0, 1fr);
        grid-template-areas: 'time marker card';
        align-items: center;
        column-gap: 0;
        row-gap: 0;
        min-height: 148px;
        padding-block: 10px;
      }

      .timeline__item--right {
        grid-template-areas: 'card marker time';
      }

      .timeline__marker {
        justify-self: center;
      }

      .timeline__time {
        justify-self: end;
        align-self: start;
        margin-top: 22px;
        padding: 12px 22px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--paper);
        font-size: 1.45rem;
        box-shadow: 0 10px 24px -20px rgba(43, 39, 34, 0.35);
      }

      .timeline__time.is-missing {
        padding: 14px 20px;
        font-size: 0.62rem;
      }

      .timeline__item--right .timeline__time {
        justify-self: start;
      }

      .timeline__card {
        padding: 24px 28px 26px;
      }

      .timeline__item:not(.timeline__item--right) .timeline__card {
        margin-left: 8px;
      }

      .timeline__item--right .timeline__card {
        margin-right: 8px;
      }
    }
  `,
})
export class TimelineComponent {
  readonly events = input.required<TimelineEvent[]>();
  readonly timeFallback = input('Godzina wkrótce');
}
