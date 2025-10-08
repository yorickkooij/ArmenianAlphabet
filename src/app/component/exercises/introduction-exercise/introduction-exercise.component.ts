import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Letter } from '../../../model/alphabet.model';

@Component({
    selector: 'app-introduction-exercise',
    templateUrl: './introduction-exercise.component.html',
    styleUrls: ['./introduction-exercise.component.scss'],
    standalone: false
})
export class IntroductionExerciseComponent {
  @Input() letter!: Letter;
  @Output() exerciseFinished = new EventEmitter();

  onFinishedClicked() {
    this.exerciseFinished.emit();
  }
}
