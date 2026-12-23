import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type SprigVariant = 'branch' | 'divider' | 'arch';

/**
 * Dekoracyjna gałązka z kwiatami (SVG) — motyw inspirowany akwarelowymi zaproszeniami:
 * oliwkowe liście i pudrowo-koralowe kwiaty. Czysto dekoracyjna — ukryta przed czytnikami ekranu.
 */
@Component({
  selector: 'app-botanical-sprig',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (variant()) {
      @case ('divider') {
        <svg
          [attr.width]="size()"
          viewBox="0 0 260 52"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M8 27h244" class="stem" />
          <g transform="translate(130 26)">
            <g transform="translate(-36 2) rotate(-24)">
              <path d="M0 0c11-11 28-13 42-2-11 11-30 13-42 2Z" class="leaf" />
            </g>
            <g transform="translate(36 2) rotate(-24) scale(-1 1)">
              <path d="M0 0c11-11 28-13 42-2-11 11-30 13-42 2Z" class="leaf" />
            </g>
            <g transform="translate(0 0) scale(0.92)">
              <circle cx="0" cy="-10" r="7.5" class="petal" />
              <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
              <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
              <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
              <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
              <circle cx="0" cy="0" r="3.4" class="heart" />
            </g>
          </g>
        </svg>
      }
      @case ('arch') {
        <svg
          [attr.width]="size()"
          viewBox="0 0 320 150"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M18 142C18 74 78 18 160 18s142 56 142 124" class="stem" />
          <g>
            <path
              d="M30 128c-2-15 8-28 23-34 2 15-8 28-23 34Z"
              class="leaf"
              transform="rotate(-10 30 128)"
            />
            <path
              d="M52 100c-2-14 8-26 22-32 2 14-8 26-22 32Z"
              class="leaf"
              transform="rotate(-28 52 100)"
            />
            <path
              d="M80 68c-2-13 7-24 20-30 2 13-7 24-20 30Z"
              class="leaf"
              transform="rotate(-48 80 68)"
            />
            <path
              d="M112 42c-1-11 6-21 18-26 2 11-6 21-18 26Z"
              class="leaf"
              transform="rotate(-66 112 42)"
            />
            <path
              d="M290 128c2-15-8-28-23-34-2 15 8 28 23 34Z"
              class="leaf"
              transform="rotate(10 290 128)"
            />
            <path
              d="M268 100c2-14-8-26-22-32-2 14 8 26 22 32Z"
              class="leaf"
              transform="rotate(28 268 100)"
            />
            <path
              d="M240 68c2-13-7-24-20-30-2 13 7 24 20 30Z"
              class="leaf"
              transform="rotate(48 240 68)"
            />
            <path
              d="M208 42c1-11-6-21-18-26-2 11 6 21 18 26Z"
              class="leaf"
              transform="rotate(66 208 42)"
            />
          </g>
          <g transform="translate(36 122) scale(1.05)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
          <g transform="translate(284 122) scale(1.05)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
          <g transform="translate(160 18) scale(0.95)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
        </svg>
      }
      @default {
        <svg
          [attr.width]="size()"
          viewBox="0 0 200 340"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M104 334C90 268 108 198 94 128 88 92 98 54 118 14" class="stem" />
          <g>
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(100 300) rotate(-160)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(102 282) rotate(-25) scale(0.95)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(96 238) rotate(-150) scale(0.9)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(102 216) rotate(-30) scale(0.85)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(92 168) rotate(-150) scale(0.85)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(98 146) rotate(-35) scale(0.8)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(94 104) rotate(-140) scale(0.75)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(102 84) rotate(-45) scale(0.7)"
            />
            <path
              d="M0 0c12-13 30-13 42 0-30 13-12 13-42 0Z"
              class="leaf"
              transform="translate(104 50) rotate(-72) scale(0.6)"
            />
          </g>
          <g transform="translate(136 70) scale(1.3)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
          <g transform="translate(66 190) scale(1)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
          <g transform="translate(140 254) scale(0.9)">
            <circle cx="0" cy="-10" r="7.5" class="petal" />
            <circle cx="9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-5.9" cy="8.1" r="7.5" class="petal petal--deep" />
            <circle cx="-9.5" cy="-3.1" r="7.5" class="petal" />
            <circle cx="0" cy="0" r="3.4" class="heart" />
          </g>
        </svg>
      }
    }
  `,
  styles: `
    :host {
      --sprig-stem: #7b8c66;
      --sprig-leaf: #a3b18c;
      --sprig-leaf-deep: #75855f;
      --sprig-petal: #f4c8b4;
      --sprig-petal-deep: #e9997f;
      --sprig-heart: #d7a45c;
      display: inline-block;
      line-height: 0;
      pointer-events: none;
    }

    svg {
      display: block;
      overflow: visible;
    }

    .stem {
      stroke: var(--sprig-stem);
      stroke-width: 1.6;
      stroke-linecap: round;
      opacity: 0.8;
    }

    .leaf {
      fill: var(--sprig-leaf);
      stroke: var(--sprig-leaf-deep);
      stroke-width: 1;
      stroke-opacity: 0.35;
    }

    .petal {
      fill: var(--sprig-petal);
    }

    .petal--deep {
      fill: var(--sprig-petal-deep);
    }

    .heart {
      fill: var(--sprig-heart);
    }
  `,
})
export class BotanicalSprigComponent {
  readonly variant = input<SprigVariant>('branch');
  readonly size = input(120);
}
