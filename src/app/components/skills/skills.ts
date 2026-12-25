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

interface Skill {
  name: string;
  category: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements AfterViewInit, OnDestroy {
  @ViewChild('skillsSection')
  skillsSection!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  skills: Skill[] = [
    {
      name: 'Angular',
      category: 'Frontend',
      icon: 'A',
      color: '#dd0031',
    },
    {
      name: 'TypeScript',
      category: 'Frontend',
      icon: 'TS',
      color: '#3178c6',
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      icon: 'JS',
      color: '#f7df1e',
    },
    {
      name: 'HTML5',
      category: 'Frontend',
      icon: 'H',
      color: '#e34f26',
    },
    {
      name: 'CSS3',
      category: 'Frontend',
      icon: 'C',
      color: '#1572b6',
    },
    {
      name: 'Java',
      category: 'Backend',
      icon: 'J',
      color: '#f89820',
    },
    {
      name: 'Spring Boot',
      category: 'Backend',
      icon: 'SB',
      color: '#6db33f',
    },
    {
      name: 'REST APIs',
      category: 'Backend',
      icon: 'API',
      color: '#00e5ff',
    },
    {
      name: 'SQL',
      category: 'Database',
      icon: 'DB',
      color: '#4479a1',
    },
    {
      name: 'Python',
      category: 'AI & Programming',
      icon: 'PY',
      color: '#3776ab',
    },
    {
      name: 'Artificial Intelligence',
      category: 'AI',
      icon: 'AI',
      color: '#a78bfa',
    },
    {
      name: 'Agentic AI',
      category: 'AI',
      icon: 'AG',
      color: '#00e5ff',
    },
    {
      name: 'Git',
      category: 'Tools',
      icon: 'G',
      color: '#f05032',
    },
  ];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    this.animationContext = gsap.context(() => {
      gsap.from('.skills-heading', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.skills-heading',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.skill-card', {
        opacity: 0,
        y: 35,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, this.skillsSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
