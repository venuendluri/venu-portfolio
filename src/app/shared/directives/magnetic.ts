import { Directive, ElementRef, HostListener, PLATFORM_ID, inject } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appMagnetic]',
  standalone: true,
})
export class Magnetic {
  private element = inject(ElementRef<HTMLElement>);
  private platformId = inject(PLATFORM_ID);

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const element = this.element.nativeElement;

    const rect = element.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    element.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.element.nativeElement.style.transform = 'translate(0, 0)';
  }
}
