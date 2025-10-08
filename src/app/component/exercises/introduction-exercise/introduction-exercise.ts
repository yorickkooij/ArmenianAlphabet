import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Letter} from '../../../model/alphabet.model';
import {LetterComponent} from "../../letter/letter.component";

@Component({
  selector: 'app-introduction-exercise',
  templateUrl: './introduction-exercise.html',
  styleUrls: ['./introduction-exercise.scss'],
  imports: [LetterComponent]
})
export class IntroductionExercise {
  @Input() letter!: Letter;
  @Output() exerciseFinished = new EventEmitter();

  onFinishedClicked() {
    this.exerciseFinished.emit();
  }
}
