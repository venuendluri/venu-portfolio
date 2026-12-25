import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  PLATFORM_ID,
  inject,
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements AfterViewInit, OnDestroy {
  @ViewChild('aboutSection')
  aboutSection!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    this.animationContext = gsap.context(() => {
      gsap.from('.about-heading', {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.about-heading',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.about-description', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.2,

        scrollTrigger: {
          trigger: '.about-description',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.about-card', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,

        scrollTrigger: {
          trigger: '.about-cards',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.journey-item', {
        opacity: 0,
        x: -40,
        duration: 0.8,
        stagger: 0.2,

        scrollTrigger: {
          trigger: '.journey-timeline',
          start: 'top 85%',
          once: true,
        },
      });
    }, this.aboutSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
