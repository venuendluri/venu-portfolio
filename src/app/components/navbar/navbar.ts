import { Component, OnInit, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  isMenuOpen = signal(false);

  isScrolled = signal(false);

  scrollProgress = signal(0);

  activeSection = signal('home');

  private sections = ['home', 'about', 'skills', 'projects', 'experience', 'ai-lab', 'contact'];

  private readonly handleScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    this.scrollProgress.set(Math.min(100, Math.max(0, progress)));

    this.isScrolled.set(scrollTop > 30);

    this.updateActiveSection();
  };

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    window.addEventListener('scroll', this.handleScroll, { passive: true });

    this.handleScroll();
  }

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  navigateTo(sectionId: string): void {
    this.closeMenu();

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    section.scrollIntoView({
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
      block: 'start',
    });

    this.activeSection.set(sectionId);

    history.replaceState(null, '', `#${sectionId}`);
  }

  private updateActiveSection(): void {
    const offset = window.innerHeight * 0.35;

    let currentSection = 'home';

    for (const sectionId of this.sections) {
      const section = document.getElementById(sectionId);

      if (!section) {
        continue;
      }

      const rect = section.getBoundingClientRect();

      if (rect.top <= offset) {
        currentSection = sectionId;
      }
    }

    this.activeSection.set(currentSection);
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.handleScroll);
    }
  }
}
