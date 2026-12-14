import { Component, OnInit, AfterViewInit, ElementRef, ChangeDetectionStrategy } from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit, AfterViewInit {
  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    // Set initial states
    gsap.set('.about-hero-image', { scale: 0.8, opacity: 0 });
    gsap.set('.about-hero-title', { y: 30, opacity: 0 });
  }

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  private initAnimations(): void {
    // Hero section
    gsap.to('.about-hero-image', {
      scrollTrigger: {
        trigger: '.about-hero',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(1.2)',
    });

    gsap.to('.about-hero-title', {
      scrollTrigger: {
        trigger: '.about-hero',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay: 0.3,
      ease: 'power3.out',
    });

    // Animate sections on scroll
    const sections = this.el.nativeElement.querySelectorAll('.about-section');
    sections.forEach((section: HTMLElement, index: number) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    });
  }
}
