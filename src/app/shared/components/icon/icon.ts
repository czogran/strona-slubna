import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../../models/wedding.models';

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('arrow-right') {
          <path d="M4 12h15" />
          <path d="m13 6 6 6-6 6" />
        }
        @case ('arrow-up-right') {
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        }
        @case ('arrow-up') {
          <path d="M12 20V5" />
          <path d="m6 11 6-6 6 6" />
        }
        @case ('arrow-down') {
          <path d="M12 4v15" />
          <path d="m6 13 6 6 6-6" />
        }
        @case ('chevron-down') {
          <path d="m6 9 6 6 6-6" />
        }
        @case ('close') {
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        }
        @case ('menu') {
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h10" />
        }
        @case ('external') {
          <path d="M14 4h6v6" />
          <path d="M20 4 11 13" />
          <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        }
        @case ('pin') {
          <path d="M20 10c0 5-7.4 10.4-7.4 10.4a1 1 0 0 1-1.2 0C9.6 19 4 15 4 10a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="2.8" />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.2 2" />
        }
        @case ('calendar') {
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
          <path d="M3 10h18" />
        }
        @case ('navigation') {
          <path d="m3.5 11 17-8.5-8.5 17-1.9-7.1L3.5 11Z" />
        }
        @case ('camera') {
          <path
            d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"
          />
          <circle cx="12" cy="13" r="3.2" />
        }
        @case ('map') {
          <path
            d="M14.1 5.6a2 2 0 0 0 1.8 0l3.6-1.8A1 1 0 0 1 21 4.6v12.8a1 1 0 0 1-.6.9l-4.5 2.3a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.7 1.8A1 1 0 0 1 3 19.4V6.6a1 1 0 0 1 .6-.9l4.5-2.3a2 2 0 0 1 1.8 0l4.2 2.2Z"
          />
          <path d="M15 5.8v15" />
          <path d="M9 3.2v15" />
        }
        @case ('heart') {
          <path
            d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"
          />
        }
        @case ('rings') {
          <circle cx="9.2" cy="14.3" r="5.3" />
          <circle cx="14.8" cy="14.3" r="5.3" />
          <path d="m7.7 5.5 1.5-2.4 1.5 2.4L9.2 8 7.7 5.5Z" />
        }
        @case ('car') {
          <path
            d="M5 17H3.8A.8.8 0 0 1 3 16.2V13c0-.9.7-1.6 1.5-1.8L7 10.8l1.7-2.6c.4-.6 1-.9 1.7-.9h5.2c.6 0 1.2.3 1.5.8l1.9 2.7 1.5.5c.9.3 1.5 1.1 1.5 2v3.7a.8.8 0 0 1-.8.8H19"
          />
          <path d="M8.5 17h7" />
          <circle cx="6.5" cy="17" r="2" />
          <circle cx="17.5" cy="17" r="2" />
          <path d="M7 10.8h10" />
        }
        @case ('sparkles') {
          <path
            d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"
          />
          <path d="M5 3v3" />
          <path d="M3.5 4.5h3" />
          <path d="M19 18v3" />
          <path d="M17.5 19.5h3" />
        }
        @case ('dinner') {
          <path d="M4 3v6a2.5 2.5 0 0 0 5 0V3" />
          <path d="M6.5 3v18" />
          <path d="M19 21V3c-2.2 1.6-3.5 4.4-3.5 7.5V14H19" />
        }
        @case ('music') {
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
        }
        @case ('cake') {
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
          <path d="M2 21h20" />
          <path d="M7 11V8" />
          <path d="M12 11V8" />
          <path d="M17 11V8" />
          <path d="M7 4.5h.01" />
          <path d="M12 4.5h.01" />
          <path d="M17 4.5h.01" />
        }
        @case ('crown') {
          <path d="m3.5 8 4.6 4.2L12 5l3.9 7.2L20.5 8l-1.8 11H5.3L3.5 8Z" />
          <path d="M5.5 16h13" />
          <circle cx="12" cy="5" r="0.8" fill="currentColor" stroke="none" />
        }
        @case ('church') {
          <path d="M12 2v5" />
          <path d="M9.5 4.5h5" />
          <path d="M6 21V11l6-4 6 4v10" />
          <path d="M4 21h16" />
          <path d="M10 21v-5a2 2 0 0 1 4 0v5" />
          <path d="M10.5 12h3" />
        }
        @case ('bottle') {
          <path d="M10 2.5h4v4.2l2 3.2V21H8V9.9l2-3.2V2.5Z" />
          <path d="M8 13h8" />
          <path d="M8 17.5h8" />
          <path d="M10 5.5h4" />
        }
        @case ('wine') {
          <path d="M7.5 3h9l-1 7a3.5 3.5 0 0 1-7 0l-1-7Z" />
          <path d="M12 14v6.5" />
          <path d="M8.5 20.5h7" />
          <path d="M8.2 7h7.6" />
        }
        @case ('red-wine') {
          <path d="M7.5 3h9l-1 7a3.5 3.5 0 0 1-7 0l-1-7Z" />
          <path
            d="M8.1 5.5h7.8l-.6 4.2a3.3 3.3 0 0 1-6.6 0l-.6-4.2Z"
            fill="currentColor"
            stroke="none"
            opacity=".3"
          />
          <path d="M12 14v6.5" />
          <path d="M8.5 20.5h7" />
        }
        @case ('sparkling') {
          <path d="M9 3h6l-.8 8a2.2 2.2 0 0 1-4.4 0L9 3Z" />
          <path d="M12 13.4V20.5" />
          <path d="M8.5 20.5h7" />
          <circle cx="11" cy="6.3" r=".55" fill="currentColor" stroke="none" />
          <circle cx="13" cy="8.6" r=".55" fill="currentColor" stroke="none" />
          <circle cx="10.8" cy="9.7" r=".45" fill="currentColor" stroke="none" />
        }
        @case ('whisky') {
          <path d="M6.5 5h11l-1.2 15H7.7L6.5 5Z" />
          <path d="M7 12h10" />
          <path d="m10 8.5 2.5 2.5" />
          <path d="m12.5 8.5-1 2.5" />
        }
        @case ('beer') {
          <path d="M6 8.5h10V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8.5Z" />
          <path d="M16 10.5h2.2a2.5 2.5 0 0 1 0 5H16" />
          <path d="M6 8.5c1.2-2 3-2.5 5-1.8 2-.8 3.8-.3 5 1.8" />
          <path d="M9 12v5.5" />
          <path d="M13 12v5.5" />
        }
        @case ('cocktail') {
          <path d="M4 5h16l-8 8.2L4 5Z" />
          <path d="M12 13.2V20" />
          <path d="M8 20h8" />
          <path d="M8.4 8.2h7.2" />
          <circle cx="17.8" cy="4.2" r="1.2" />
          <path d="M17.8 5.4 16.4 8" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      line-height: 0;
      vertical-align: middle;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly strokeWidth = input(1.5);
}
