import { Component, AfterViewInit, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  imports: [],
  templateUrl: './custom-cursor.html',
  styleUrl: './custom-cursor.scss',
})
export class CustomCursor implements AfterViewInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private frameId = 0;

  isVisible = signal(false);
  isHovering = signal(false);

  cursorX = signal(0);
  cursorY = signal(0);

  private readonly handleMouseMove = (event: MouseEvent) => {
    const x = event.clientX;
    const y = event.clientY;

    const target = event.target;

    cancelAnimationFrame(this.frameId);

    this.frameId = requestAnimationFrame(() => {
      this.cursorX.set(x);
      this.cursorY.set(y);

      this.isVisible.set(true);

      this.isHovering.set(
        target instanceof Element && !!target.closest('a, button, .skill-card, .project-card'),
      );
    });
  };

  private readonly handleMouseLeave = () => {
    this.isVisible.set(false);
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    document.addEventListener('mousemove', this.handleMouseMove);

    document.addEventListener('mouseleave', this.handleMouseLeave);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    document.removeEventListener('mousemove', this.handleMouseMove);

    document.removeEventListener('mouseleave', this.handleMouseLeave);
    cancelAnimationFrame(this.frameId);
  }
}
