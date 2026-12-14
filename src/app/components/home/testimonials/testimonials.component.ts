import { Component, ElementRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';


@Component({
    selector: 'app-testimonials',
    imports: [],
    templateUrl: './testimonials.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  @ViewChild('mediaScroller') mediaScroller!: ElementRef;

  scrollLeft() {
    this.mediaScroller.nativeElement.scrollLeft -= 150; // Adjust the value as needed
  }

  scrollRight() {
    this.mediaScroller.nativeElement.scrollLeft += 150; // Adjust the value as needed
  }
}
