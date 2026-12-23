import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Delikatnie odkrywa element po wejściu w obszar widoku.
 * Użycie: <div appReveal [appRevealDelay]="120">...</div>
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);

  /** Opóźnienie animacji w milisekundach. */
  readonly revealDelay = input(0, { alias: 'appRevealDelay' });

  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    const element = this.elementRef.nativeElement;
    const view = this.document.defaultView;
    const prefersReducedMotion =
      view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;

    if (!view || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('reveal', 'is-visible');
      return;
    }

    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${Number(this.revealDelay()) || 0}ms`);

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('is-visible');
            this.observer?.disconnect();
            this.observer = null;
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
