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

interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience implements AfterViewInit, OnDestroy {
  @ViewChild('experienceSection')
  experienceSection!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  experiences: ExperienceItem[] = [
    {
      id: 1,

      company: 'Cognizant',

      role: 'Programmer Analyst',

      duration: 'November 2025 - Present',

      location: 'Bengaluru, India',

      type: 'Full-Time',

      description:
        'Working in frontend development with Angular and TypeScript, contributing to application enhancements, bug fixes, and software development activities.',

      responsibilities: [
        'Developing and maintaining frontend features using Angular and TypeScript.',
        'Implementing UI enhancements based on project requirements.',
        'Identifying and resolving application bugs.',
        'Collaborating with team members through Git-based development workflows.',
        'Supporting end-to-end and regression testing activities.',
        'Reviewing feedback and improving code quality.',
      ],

      technologies: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'SCSS', 'Git'],

      current: true,
    },
  ];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    this.animationContext = gsap.context(() => {
      // Heading animation

      gsap.from('.experience-heading', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.experience-heading',
          start: 'top 85%',
          once: true,
        },
      });

      // Timeline animation

      gsap.from('.timeline-item', {
        opacity: 0,
        x: -40,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.experience-timeline',
          start: 'top 85%',
          once: true,
        },
      });

      // Experience details animation

      gsap.from('.responsibility-item', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: '.responsibilities',
          start: 'top 90%',
          once: true,
        },
      });
    }, this.experienceSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
