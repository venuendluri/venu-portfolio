import { Directive, ElementRef, HostListener, OnDestroy, PLATFORM_ID, inject } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appTilt]',
  standalone: true,
})
export class Tilt implements OnDestroy {
  private element = inject(ElementRef<HTMLElement>);
  private platformId = inject(PLATFORM_ID);

  private frameId = 0;

  private canAnimate(): boolean {
    return (
      isPlatformBrowser(this.platformId) &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!this.canAnimate()) {
      return;
    }

    const element = this.element.nativeElement;
    const rect = element.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 8;
    const rotateY = (x - 0.5) * 8;

    cancelAnimationFrame(this.frameId);

    this.frameId = requestAnimationFrame(() => {
      element.style.setProperty('--rotate-x', `${rotateX}deg`);

      element.style.setProperty('--rotate-y', `${rotateY}deg`);

      element.style.setProperty('--mouse-x', `${x * 100}%`);

      element.style.setProperty('--mouse-y', `${y * 100}%`);
    });
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    this.reset();
  }

  private reset(): void {
    cancelAnimationFrame(this.frameId);

    const element = this.element.nativeElement;

    element.style.setProperty('--rotate-x', '0deg');
    element.style.setProperty('--rotate-y', '0deg');
  }

  ngOnDestroy(): void {
    this.reset();
  }
}
