import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon';
import { IconName } from '../../../models/wedding.models';

/**
 * Nagłówek sekcji: mała etykieta, dwuczęściowy tytuł z akcentem pochyłym
 * oraz opcjonalny wstęp. `align` decyduje o wyrównaniu, `level` o poziomie nagłówka.
 */
@Component({
  selector: 'app-section-title',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="section-title"
      [class.section-title--center]="align() === 'center'"
      [class.on-dark]="dark()"
    >
      @if (eyebrow()) {
        <span class="eyebrow" [class.eyebrow--center]="align() === 'center'">
          @if (icon()) {
            <app-icon [name]="icon()!" [size]="15" />
          }
          {{ eyebrow() }}
        </span>
      }

      <h2 class="title section-title__heading" [class.section-title__heading--lg]="size() === 'lg'">
        {{ title() }}
        @if (accent()) {
          <span class="accent">{{ accent() }}</span>
        }
      </h2>

      @if (lead()) {
        <p class="lead section-title__lead">{{ lead() }}</p>
      }
    </header>
  `,
  styles: `
    :host {
      display: block;
    }

    .section-title {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 18px;
      max-width: 760px;
    }

    .section-title--center {
      align-items: center;
      margin-inline: auto;
      text-align: center;
    }

    .section-title__heading {
      max-width: 18ch;
    }

    .section-title__heading--lg {
      font-size: clamp(2.5rem, 5.6vw, 4.6rem);
    }

    .section-title--center .section-title__heading {
      max-width: 22ch;
    }

    .section-title__lead {
      max-width: 56ch;
    }

    .eyebrow app-icon {
      margin-right: -6px;
    }

    @media (max-width: 575px) {
      .section-title {
        gap: 14px;
      }

      .section-title__heading,
      .section-title--center .section-title__heading {
        max-width: 100%;
      }
    }
  `,
})
export class SectionTitleComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly accent = input('');
  readonly lead = input('');
  readonly align = input<'left' | 'center'>('left');
  readonly size = input<'md' | 'lg'>('md');
  readonly dark = input(false);
  readonly icon = input<IconName | null>(null);
}
