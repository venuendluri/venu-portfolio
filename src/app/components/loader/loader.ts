import { Component, OnInit, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [],
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  isVisible = signal(true);
  isLeaving = signal(false);
  progress = signal(0);

  private progressTimer?: ReturnType<typeof setInterval>;
  private exitTimer?: ReturnType<typeof setTimeout>;
  private removeTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.isVisible.set(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      this.isVisible.set(false);
      return;
    }

    let value = 0;

    this.progressTimer = setInterval(() => {
      value = Math.min(value + 5, 100);
      this.progress.set(value);

      if (value >= 100) {
        clearInterval(this.progressTimer);

        this.exitTimer = setTimeout(() => {
          this.isLeaving.set(true);
        }, 200);

        this.removeTimer = setTimeout(() => {
          this.isVisible.set(false);
        }, 850);
      }
    }, 20);
  }

  ngOnDestroy(): void {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
    }

    if (this.exitTimer) {
      clearTimeout(this.exitTimer);
    }

    if (this.removeTimer) {
      clearTimeout(this.removeTimer);
    }
  }
}
