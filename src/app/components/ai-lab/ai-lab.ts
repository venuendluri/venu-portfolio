import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface AIConcept {
  number: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  tags: string[];
}

interface TerminalLine {
  type: 'command' | 'output';
  text: string;
}

@Component({
  selector: 'app-ai-lab',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ai-lab.html',
  styleUrl: './ai-lab.scss',
})
export class AiLab implements AfterViewInit, OnDestroy {
  @ViewChild('labSection')
  labSection!: ElementRef<HTMLElement>;

  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  terminalInput = '';

  terminalHistory = signal<TerminalLine[]>([
    {
      type: 'output',
      text: 'VENU.EXE AI LAB TERMINAL',
    },
    {
      type: 'output',
      text: 'Interactive technology exploration environment.',
    },
    {
      type: 'output',
      text: 'Type "help" to see available commands.',
    },
  ]);

  concepts: AIConcept[] = [
    {
      number: '01',
      title: 'Artificial Intelligence',
      description:
        'Exploring intelligent systems, machine learning concepts, and AI-powered applications.',

      icon: 'AI',
      color: '#8b5cf6',

      tags: ['AI', 'Python', 'Intelligent Systems'],
    },
    {
      number: '02',
      title: 'Agentic AI',
      description:
        'Exploring autonomous agents, tool usage, reasoning workflows, and multi-step task execution.',

      icon: 'AG',
      color: '#00e5ff',

      tags: ['AI Agents', 'Automation', 'Workflows'],
    },
    {
      number: '03',
      title: 'Intelligent Automation',
      description:
        'Discovering ways to combine modern applications with automation and AI-assisted workflows.',

      icon: 'AU',
      color: '#a78bfa',

      tags: ['Automation', 'APIs', 'Integration'],
    },
  ];

  // =====================================
  // INTERACTIVE TERMINAL
  // =====================================

  executeCommand(): void {
    const command = this.terminalInput.trim().toLowerCase();

    this.terminalInput = '';

    if (!command) {
      return;
    }

    if (command === 'clear') {
      this.terminalHistory.set([]);
      return;
    }

    const responses: Record<string, string> = {
      help: 'Available commands: help, about, skills, ai, agentic, projects, clear',

      about: 'Venu Endluri | Angular Developer | AI & Agentic AI Explorer',

      skills: 'Angular, TypeScript, Java, Spring Boot, Python, SQL, AI, Agentic AI',

      ai: 'Artificial Intelligence enables systems to perform tasks involving learning, reasoning, and decision-making.',

      agentic:
        'Agentic AI systems can plan tasks, use tools, and execute multi-step workflows with varying levels of autonomy.',

      projects: 'Explore the Projects section to see development work and planned experiments.',
    };

    const response =
      responses[command] ?? `Unknown command: ${command}. Type "help" for available commands.`;

    this.terminalHistory.update((history) =>
      [
        ...history,
        {
          type: 'command' as const,
          text: command,
        },
        {
          type: 'output' as const,
          text: response,
        },
      ].slice(-20),
    );
  }

  // =====================================
  // GSAP SCROLL ANIMATIONS
  // =====================================

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    this.animationContext = gsap.context(() => {
      gsap.from('.lab-heading', {
        opacity: 0,
        y: 45,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.lab-heading',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.neural-panel', {
        opacity: 0,
        x: -45,
        duration: 1,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.lab-showcase',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.terminal-panel', {
        opacity: 0,
        x: 45,
        duration: 1,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.lab-showcase',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.concept-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.concept-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, this.labSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
