import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  Renderer2,
  ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NavbarContentComponent,
  NavbarToggle,
} from './navbar-content/navbar-content.component';

@Component({
    selector: 'app-navbar',
    imports: [CommonModule, NavbarContentComponent],
    templateUrl: './navbar.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  isNavbarVisible = false;
  get buttonImage(): string {
    return this.isNavbarVisible ? 'close.svg' : 'hamburger.svg';
  }
  constructor(private renderer: Renderer2, private el: ElementRef) {}
  private lastScrollTop = 0;

  ngOnInit() {
    // Show navbar by default on desktop
    if (window.innerWidth >= 780) {
      this.isNavbarVisible = true;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScrollTop =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    if (window.innerWidth >= 780) {
      if (currentScrollTop > this.lastScrollTop) {
        // Scrolling down
        this.isNavbarVisible = false;
      } else {
        // Scrolling up
        this.isNavbarVisible = true;
      }
    }

    this.lastScrollTop = currentScrollTop;
  }

  toggleNavbar() {
    this.onToggleNavbar({ isNavbarVisible: !this.isNavbarVisible });
  }
  onToggleNavbar(data: NavbarToggle): void {
    this.isNavbarVisible = data.isNavbarVisible;
    if (window.innerWidth <= 780) {
      this.renderer.setStyle(
        document.body,
        'overflow',
        this.isNavbarVisible ? 'hidden' : ''
      );
    }
  }
}
