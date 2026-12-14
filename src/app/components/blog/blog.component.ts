import { Component, OnInit, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BLOG_ARTICLES, BlogArticle } from './blog-data';

gsap.registerPlugin(ScrollTrigger);

@Component({
    selector: 'app-blog',
    imports: [],
    templateUrl: './blog.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './blog.component.scss'
})
export class BlogComponent implements OnInit, AfterViewInit {
  articles = BLOG_ARTICLES;
  selectedArticle: BlogArticle | null = null;

  ngOnInit() {
    // Set initial states for animations
    gsap.set('.blog-hero-title', { opacity: 0, y: 30 });
    gsap.set('.blog-card', { opacity: 0, y: 50 });
  }

  ngAfterViewInit() {
    this.initAnimations();
  }

  initAnimations() {
    // Hero title animation
    gsap.to('.blog-hero-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.blog-hero-title',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    // Blog cards staggered animation
    gsap.to('.blog-card', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.blog-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }

  openArticle(article: BlogArticle) {
    this.selectedArticle = article;
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 100);
  }

  closeArticle() {
    this.selectedArticle = null;
  }
}
