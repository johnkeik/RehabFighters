import { Component, EventEmitter, HostListener, Output, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule } from '@angular/router';

export interface NavbarToggle {
  isNavbarVisible: boolean;
}
@Component({
    selector: 'app-navbar-content',
    imports: [RouterModule],
    templateUrl: './navbar-content.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './navbar-content.component.scss'
})
export class NavbarContentComponent {
  @Output() onToggleNavbar: EventEmitter<NavbarToggle> = new EventEmitter();
  isNavbarVisible = false;

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.updateNavbarVisibility();
  }
  ngOnInit(): void {
    // Initialize the navbar visibility on component initialization
    this.updateNavbarVisibility();
  }

  private updateNavbarVisibility(): void {
    // Set isNavbarVisible to true when the screen width is greater than 780px
    this.isNavbarVisible = window.innerWidth > 780;
    this.onToggleNavbar.emit({ isNavbarVisible: this.isNavbarVisible });
  }

  toggleNavbar() {
    this.isNavbarVisible = !this.isNavbarVisible;
    this.onToggleNavbar.emit({ isNavbarVisible: this.isNavbarVisible });
  }

  closeNavbar() {
    if (window.innerWidth < 780) {
      this.isNavbarVisible = false;
      this.onToggleNavbar.emit({ isNavbarVisible: this.isNavbarVisible });
    }
  }
}
