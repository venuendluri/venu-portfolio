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

interface Project {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  category: string;
  status: string;
  githubUrl: string;
  liveUrl: string;
  color: string;
  icon: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements AfterViewInit, OnDestroy {
  @ViewChild('projectsSection')
  projectsSection!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  projects: Project[] = [
    {
      id: 1,
      number: '01',
      title: 'Employee Management System',
      subtitle: 'Modern Workforce Management',
      description:
        'An Angular-based application designed to manage employee information, forms, validation, and employee records through a clean and responsive interface.',

      technologies: ['Angular', 'TypeScript', 'HTML', 'SCSS'],

      category: 'FRONTEND APPLICATION',
      status: 'IN DEVELOPMENT',

      githubUrl: '',
      liveUrl: '',

      color: '#8b5cf6',
      icon: 'EMP',
    },

    {
      id: 2,
      number: '02',
      title: 'AI Employee Support Assistant',
      subtitle: 'Intelligent Workplace Assistance',
      description:
        'A planned AI-powered assistant concept for answering employee questions, supporting common workplace tasks, and exploring agent-based workflows.',

      technologies: ['Python', 'AI', 'Agentic AI', 'REST APIs'],

      category: 'AI APPLICATION',
      status: 'PLANNED',

      githubUrl: '',
      liveUrl: '',

      color: '#00e5ff',
      icon: 'AI',
    },

    {
      id: 3,
      number: '03',
      title: 'Java Full Stack Application',
      subtitle: 'Connected Frontend & Backend',
      description:
        'A planned full-stack application combining Angular, Java, Spring Boot, REST APIs, and SQL to explore end-to-end application development.',

      technologies: ['Angular', 'Java', 'Spring Boot', 'SQL'],

      category: 'FULL STACK APPLICATION',
      status: 'PLANNED',

      githubUrl: '',
      liveUrl: '',

      color: '#a78bfa',
      icon: 'DEV',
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

      gsap.from('.projects-heading', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.projects-heading',
          start: 'top 85%',
          once: true,
        },
      });

      // Project cards animation

      gsap.utils.toArray<HTMLElement>('.project-card').forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          overwrite: 'auto',

          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, this.projectsSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
