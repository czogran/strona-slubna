import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type SprigVariant = 'branch' | 'divider' | 'arch';

/**
 * Dekoracyjna gałązka oliwna (SVG, dziedziczy kolor przez currentColor).
 * Czysto dekoracyjna — ukryta przed czytnikami ekranu.
 */
@Component({
  selector: 'app-botanical-sprig',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (variant()) {
      @case ('divider') {
        <svg
          [attr.width]="size()"
          viewBox="0 0 220 44"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 22h208" opacity=".55" />
          <g fill="currentColor" fill-opacity=".14">
            <path d="M78 22c8-12 24-12 32 0-8 12-24 12-32 0Z" />
            <path d="M142 22c-8-12-24-12-32 0 8 12 24 12 32 0Z" />
            <path d="M96 22c4-14 18-18 28-12-6 12-18 16-28 12Z" />
            <path d="M124 22c-4 14-18 18-28 12 6-12 18-16 28-12Z" />
          </g>
          <circle cx="110" cy="22" r="3" fill="currentColor" />
          <circle cx="66" cy="22" r="2" fill="currentColor" />
          <circle cx="154" cy="22" r="2" fill="currentColor" />
        </svg>
      }
      @case ('arch') {
        <svg
          [attr.width]="size()"
          viewBox="0 0 300 130"
          fill="none"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 122C12 58 68 10 150 10s138 48 138 112" opacity=".7" />
          <g fill="currentColor" fill-opacity=".12">
            <path d="M48 122c2-18 14-30 30-34-2 18-14 30-30 34Z" />
            <path d="M60 96c10-14 26-18 40-12-10 14-26 18-40 12Z" />
            <path d="M252 122c-2-18-14-30-30-34 2 18 14 30 30 34Z" />
            <path d="M240 96c-10-14-26-18-40-12 10 14 26 18 40 12Z" />
            <path d="M150 10c0-8 6-10 10-10-2 6-4 9-10 10Z" />
          </g>
          <circle cx="150" cy="10" r="3.2" fill="currentColor" />
        </svg>
      }
      @default {
        <svg
          [attr.width]="size()"
          viewBox="0 0 200 340"
          fill="none"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M108 336C94 268 104 196 92 128 86 92 94 54 112 12" opacity=".75" />
          <g fill="currentColor" fill-opacity=".13">
            <path d="M101 286c-26-10-38-32-36-58 26 8 40 30 36 58Z" />
            <path d="M103 250c26-8 40-28 42-54-26 6-42 26-42 54Z" />
            <path d="M95 204c-24-8-38-28-38-54 24 8 40 28 38 54Z" />
            <path d="M96 164c26-8 42-26 44-52-26 8-42 26-44 52Z" />
            <path d="M92 122c-22-6-36-26-36-50 24 8 38 26 36 50Z" />
            <path d="M94 88c22-8 36-26 38-48-24 6-38 24-38 48Z" />
            <path d="M96 54c-16-6-26-20-26-40 18 8 28 22 26 40Z" />
            <path d="M104 30c16-6 26-18 30-30-18 4-28 14-30 30Z" />
          </g>
          <g fill="currentColor">
            <ellipse cx="136" cy="292" rx="7" ry="5" transform="rotate(-24 136 292)" />
            <ellipse cx="70" cy="244" rx="6.5" ry="4.5" transform="rotate(28 70 244)" />
            <ellipse cx="146" cy="210" rx="6" ry="4.5" transform="rotate(-22 146 210)" />
            <ellipse cx="70" cy="172" rx="6" ry="4.5" transform="rotate(26 70 172)" />
          </g>
        </svg>
      }
    }
  `,
  styles: `
    :host {
      display: inline-block;
      line-height: 0;
      color: var(--gold);
      pointer-events: none;
    }
  `,
})
export class BotanicalSprigComponent {
  readonly variant = input<SprigVariant>('branch');
  readonly size = input(120);
}
