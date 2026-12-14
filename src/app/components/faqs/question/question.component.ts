import { Component, Input, ChangeDetectionStrategy } from '@angular/core';


@Component({
    selector: 'app-question',
    imports: [],
    templateUrl: './question.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './question.component.scss'
})
export class QuestionComponent {
  @Input() title: string;
  showDescription = false;

  get buttonImage(): string {
    return this.showDescription ? 'minus.svg' : 'plus.svg';
  }
  toggleDescription() {
    console.log('coming here');
    this.showDescription = !this.showDescription;
  }
}
