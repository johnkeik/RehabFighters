import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-contact-card',
    imports: [RouterModule],
    templateUrl: './contact-card.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact-card.component.scss'
})
export class ContactCardComponent {
  constructor(private router: Router) {}
  navigateToContactPage() {
    console.log('here');
    this.router.navigate(['/contact']);
  }
}
