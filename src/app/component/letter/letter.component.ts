import {Component, computed, inject, Input, Signal} from '@angular/core';
import { Letter } from '../../model/alphabet.model';
import {ExerciseStore, LetterState, maxTimesLearned} from '../../state/exercise.state';

@Component({
    selector: 'app-letter',
    templateUrl: './letter.component.html',
    styleUrls: ['./letter.component.css'],
    standalone: false
})
export class LetterComponent {
  @Input() letter!: Letter;
  private readonly store = inject(ExerciseStore);
  protected readonly state$: Signal<LetterState> = computed(() =>
    this.store.learningState().find(l => l.letter.lowercase === this.letter.lowercase) || { letter: this.letter, timesLearned: 0}
  );
  protected maxTimesLearned = maxTimesLearned;
}
