import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  NgZone,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import * as THREE from 'three';

import { Magnetic } from '../../shared/directives/magnetic';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [Magnetic],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection')
  heroSection!: ElementRef<HTMLElement>;

  @ViewChild('crystalCanvas')
  crystalCanvas!: ElementRef<HTMLCanvasElement>;

  private platformId = inject(PLATFORM_ID);
  private ngZone = inject(NgZone);

  developerTitles = [
    'Angular Developer',
    'Frontend Developer',
    'Java Full Stack Developer',
    'AI & Agentic AI Enthusiast',
  ];

  currentTitle = signal(this.developerTitles[0]);

  private titleIndex = 0;
  private titleInterval?: ReturnType<typeof setInterval>;

  private animationContext?: gsap.Context;

  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private renderer?: THREE.WebGLRenderer;

  private crystal?: THREE.Mesh<THREE.IcosahedronGeometry, THREE.MeshPhysicalMaterial>;

  private frameId = 0;

  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;

  private isHeroVisible = true;
  private reducedMotion = false;

  private pointerX = 0;
  private pointerY = 0;

  private readonly handlePointerMove = (event: PointerEvent) => {
    const rect = this.heroSection.nativeElement.getBoundingClientRect();

    this.pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

    this.pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  // =====================================
  // ANGULAR LIFECYCLE
  // =====================================

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!this.reducedMotion) {
      this.startTitleAnimation();
      this.startEntranceAnimation();
    }

    this.ngZone.runOutsideAngular(() => {
      this.initializeThreeJS();
    });

    this.heroSection.nativeElement.addEventListener('pointermove', this.handlePointerMove);
  }

  // =====================================
  // ANIMATED DEVELOPER TITLES
  // =====================================

  private startTitleAnimation(): void {
    this.titleInterval = setInterval(() => {
      this.titleIndex = (this.titleIndex + 1) % this.developerTitles.length;

      this.ngZone.run(() => {
        this.currentTitle.set(this.developerTitles[this.titleIndex]);
      });
    }, 3000);
  }

  // =====================================
  // GSAP ENTRANCE ANIMATIONS
  // =====================================

  private startEntranceAnimation(): void {
    const section = this.heroSection.nativeElement;

    this.animationContext = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      timeline
        .from('.hero-eyebrow', {
          opacity: 0,
          y: 25,
          duration: 0.7,
        })
        .from(
          '.hero-heading',
          {
            opacity: 0,
            y: 70,
            duration: 1,
          },
          '-=0.3',
        )
        .from(
          '.hero-name',
          {
            opacity: 0,
            y: 50,
            duration: 0.8,
          },
          '-=0.5',
        )
        .from(
          '.hero-role',
          {
            opacity: 0,
            y: 30,
            duration: 0.6,
          },
          '-=0.3',
        )
        .from(
          '.hero-description',
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
          },
          '-=0.3',
        )
        .from(
          '.hero-actions',
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
          },
          '-=0.3',
        )
        .from(
          '.hero-visual',
          {
            opacity: 0,
            scale: 0.85,
            duration: 1.2,
          },
          '-=1',
        );
    }, section);
  }

  // =====================================
  // THREE.JS INITIALIZATION
  // =====================================

  private initializeThreeJS(): void {
    const canvas = this.crystalCanvas.nativeElement;
    const container = canvas.parentElement;

    if (!container) {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);

    this.camera.position.z = 5;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.warn('Three.js rendering is unavailable:', error);

      return;
    }

    // Performance optimization

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    this.renderer.setSize(width, height, false);

    // =====================================
    // CRYSTAL GEOMETRY
    // =====================================

    const geometry = new THREE.IcosahedronGeometry(1.5, 1);

    const material = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      metalness: 0.45,
      roughness: 0.15,
      transmission: 0.35,
      thickness: 1.5,
      transparent: true,
      opacity: 0.95,
      flatShading: true,
      side: THREE.DoubleSide,
    });

    this.crystal = new THREE.Mesh(geometry, material);

    this.scene.add(this.crystal);

    // =====================================
    // LIGHTING
    // =====================================

    const purpleLight = new THREE.PointLight(0x8b5cf6, 35);

    purpleLight.position.set(3, 3, 4);
    this.scene.add(purpleLight);

    const cyanLight = new THREE.PointLight(0x00e5ff, 30);

    cyanLight.position.set(-3, -2, 3);
    this.scene.add(cyanLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);

    this.scene.add(ambientLight);

    // =====================================
    // WIREFRAME OUTLINE
    // =====================================

    const edges = new THREE.EdgesGeometry(geometry);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.3,
    });

    const wireframe = new THREE.LineSegments(edges, lineMaterial);

    this.crystal.add(wireframe);

    // =====================================
    // RESPONSIVE CANVAS
    // =====================================

    this.resizeObserver = new ResizeObserver(() => {
      if (!this.camera || !this.renderer) {
        return;
      }

      const newWidth = Math.max(container.clientWidth, 1);

      const newHeight = Math.max(container.clientHeight, 1);

      this.camera.aspect = newWidth / newHeight;

      this.camera.updateProjectionMatrix();

      this.renderer.setSize(newWidth, newHeight, false);
    });

    this.resizeObserver.observe(container);

    // =====================================
    // VISIBILITY OBSERVER
    // =====================================

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        this.isHeroVisible = entries[0].isIntersecting;
      },
      {
        threshold: 0.1,
      },
    );

    this.intersectionObserver.observe(this.heroSection.nativeElement);

    // =====================================
    // ANIMATION LOOP
    // =====================================

    const animate = () => {
      if (!this.scene || !this.camera || !this.renderer) {
        return;
      }

      if (this.isHeroVisible) {
        if (this.crystal && !this.reducedMotion) {
          this.crystal.rotation.y += 0.004;
          this.crystal.rotation.x += 0.002;

          this.crystal.rotation.y +=
            (this.pointerX * 0.15 - (this.crystal.rotation.y % (Math.PI * 2))) * 0.002;

          this.crystal.position.y = Math.sin(performance.now() * 0.001) * 0.12;
        }

        this.renderer.render(this.scene, this.camera);
      }

      if (!this.reducedMotion) {
        this.frameId = requestAnimationFrame(animate);
      }
    };

    animate();
  }

  // =====================================
  // CLEANUP
  // =====================================

  ngOnDestroy(): void {
    if (this.titleInterval) {
      clearInterval(this.titleInterval);
    }

    this.animationContext?.revert();

    if (isPlatformBrowser(this.platformId)) {
      this.heroSection.nativeElement.removeEventListener('pointermove', this.handlePointerMove);

      cancelAnimationFrame(this.frameId);
    }

    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();

    if (this.crystal) {
      this.crystal.children.forEach((child) => {
        if (child instanceof THREE.LineSegments) {
          child.geometry.dispose();

          const material = child.material;

          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });

      this.crystal.geometry.dispose();
      this.crystal.material.dispose();
    }

    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
  }
}
