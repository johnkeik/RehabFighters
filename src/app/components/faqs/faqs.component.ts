import { Component, OnInit, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FAQS, FAQ } from './faqs-data';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-faqs',
    imports: [],
    templateUrl: './faqs.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './faqs.component.scss'
})
export class FaqsComponent implements OnInit, AfterViewInit {
  faqs = FAQS;
  expandedId: number | null = null;

  ngOnInit() {
    // Empty - we'll set states in ngAfterViewInit
  }

  ngAfterViewInit() {
    // Set initial states for animations
    gsap.set('.faqs-hero-title', { opacity: 0, y: 30 });
    gsap.set('.faq-item', { opacity: 0, y: 20 });
    
    setTimeout(() => {
      this.initAnimations();
    }, 50);
  }

  initAnimations() {
    // Hero title animation
    gsap.to('.faqs-hero-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    });

    // FAQ items staggered animation
    gsap.to('.faq-item', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: {
        each: 0.15,
        from: 'start'
      },
      delay: 0.3,
      ease: 'power2.out'
    });
  }

  toggleFaq(id: number): void {
    this.expandedId = this.expandedId === id ? null : id;
  }

  isExpanded(id: number): boolean {
    return this.expandedId === id;
  }

  isArray(value: any): value is string[] {
    return Array.isArray(value);
  }
  
  asArray(value: string | string[]): string[] {
    return value as string[];
  }
}
