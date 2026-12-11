import {Directive, ElementRef, HostListener, Inject, Input} from '@angular/core';
import {DOCUMENT} from '@angular/common';

const SAFE_ID_SELECTOR = /^#[A-Za-z0-9_-]+$/;

/**
 * Smoothly scrolls to a target element matching scrollTargetSelector or href.
 */
@Directive({
  selector: '[scrollTo]',
  standalone: true
})
export class ScrollToDirective {
  @Input() scrollTargetSelector?: string;

  constructor(
    private el: ElementRef<HTMLElement>,
    @Inject(DOCUMENT) private document: Document
  ) {}

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    const selector =
      this.scrollTargetSelector || this.el.nativeElement.getAttribute('href');
    if (!selector || !SAFE_ID_SELECTOR.test(selector)) {
      return;
    }

    const target = this.document.getElementById(selector.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }
}
