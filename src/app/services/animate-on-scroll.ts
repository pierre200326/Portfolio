import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AnimateOnScroll {
  private platformId = inject(PLATFORM_ID);

  observe(elements: HTMLElement[], options?: IntersectionObserverInit) {
    if (!isPlatformBrowser(this.platformId)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // déclenche une seule fois
        }
      });
    }, {
      threshold: 0.1,
      ...options
    });

    elements.forEach(el => observer.observe(el));
  }
}
