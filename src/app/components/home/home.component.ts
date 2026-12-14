import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactCardComponent } from './contact-card/contact-card.component';
import { AboutInfoComponent } from './about-info/about-info.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-home',
    imports: [
        CommonModule,
        ContactCardComponent,
        AboutInfoComponent,
        TestimonialsComponent,
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit {
  isVisible = true;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    // Immediately set initial states with GSAP before anything renders
    gsap.set('.hero-title', { y: 50, opacity: 0 });
    gsap.set('.hero-divider', { scaleX: 0, opacity: 0 });
    gsap.set('.hero-tagline-text', { y: 30, opacity: 0 });
  }

  ngAfterViewInit(): void {
    // Initialize animations immediately
    this.initAnimations();
  }

  private initAnimations(): void {
    const hero = this.el.nativeElement.querySelector('.hero-section');
    const aboutSection = this.el.nativeElement.querySelector('.about-section');
    const ctaSection = this.el.nativeElement.querySelector('.cta-section');
    const testimonialsSection = this.el.nativeElement.querySelector('.testimonials-section');

    // Hero entrance animation with stagger - triggered by scroll
    gsap.to('.hero-title', {
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.to('.hero-divider', {
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      scaleX: 1,
      opacity: 1,
      duration: 0.8,
      delay: 0.3,
      ease: 'power2.out',
    });

    gsap.to('.hero-tagline-text', {
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay: 0.6,
      ease: 'power2.out',
    });

    // About section scroll animation
    gsap.from(aboutSection, {
      scrollTrigger: {
        trigger: aboutSection,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    // CTA section scroll animation
    gsap.from(ctaSection, {
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)',
    });

    // Testimonials section scroll animation
    gsap.from(testimonialsSection, {
      scrollTrigger: {
        trigger: testimonialsSection,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }
}
