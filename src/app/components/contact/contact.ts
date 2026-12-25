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

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements AfterViewInit, OnDestroy {
  @ViewChild('contactSection')
  contactSection!: ElementRef<HTMLElement>;

  private fb = inject(FormBuilder);
  private platformId = inject(PLATFORM_ID);

  private animationContext?: gsap.Context;

  submitted = signal(false);

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],

    email: ['', [Validators.required, Validators.email]],

    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  get name() {
    return this.contactForm.get('name');
  }

  get email() {
    return this.contactForm.get('email');
  }

  get message() {
    return this.contactForm.get('message');
  }

  // =====================================
  // FORM SUBMISSION
  // =====================================

  submitForm(): void {
    this.submitted.set(true);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formValue = this.contactForm.value;

    const subject = encodeURIComponent(`Portfolio Contact from ${formValue.name}`);

    const body = encodeURIComponent(
      `Name: ${formValue.name}\n` +
        `Email: ${formValue.email}\n\n` +
        `Message:\n${formValue.message}`,
    );

    // Replace this with your actual email address.
    const recipientEmail = 'YOUR_EMAIL@example.com';

    const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    if (isPlatformBrowser(this.platformId)) {
      window.location.href = mailtoUrl;
    }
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
      gsap.from('.contact-heading', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.contact-heading',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.contact-info', {
        opacity: 0,
        x: -40,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.contact-layout',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.contact-form-card', {
        opacity: 0,
        x: 40,
        duration: 0.9,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.contact-layout',
          start: 'top 85%',
          once: true,
        },
      });
    }, this.contactSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
