import { Component, OnInit, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INJURY_CATEGORIES } from './injuries-data';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-common-injuries',
    imports: [],
    templateUrl: './common-injuries.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './common-injuries.component.scss'
})
export class CommonInjuriesComponent implements OnInit, AfterViewInit {
  categories = INJURY_CATEGORIES;

  ngOnInit() {
    // Empty - we'll set states in ngAfterViewInit
  }

  ngAfterViewInit() {
    // Set initial states for animations - must be here for route changes
    gsap.set('.injuries-hero-title', { opacity: 0, y: 30 });
    gsap.set('.injury-card', { opacity: 0, y: 50 });
    
    setTimeout(() => {
      this.initAnimations();
    }, 50);
  }

  initAnimations() {
    // Hero title animation - immediate on page load
    gsap.to('.injuries-hero-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    });

    // Injury cards staggered animation - immediate on page load
    gsap.to('.injury-card', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: {
        each: 0.2,
        from: 'start'
      },
      ease: 'power2.out',
      delay: 0.3
    });
  }
}
