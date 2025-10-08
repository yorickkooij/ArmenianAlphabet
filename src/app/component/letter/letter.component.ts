import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { Letter } from 'src/app/model/alphabet.model';
import { ExerciseState, maxTimesLearned } from 'src/app/state/exercise.state';

@Component({
    selector: 'app-letter',
    templateUrl: './letter.component.html',
    styleUrls: ['./letter.component.css'],
    standalone: false
})
export class LetterComponent {
  @Input() letter!: Letter;
  state$: Observable<{letter?: Letter, timesLearned: number}>;
  maxprogress = maxTimesLearned;

  constructor(private readonly store: Store<{state: ExerciseState}>){
    this.state$ = store.select('state').pipe(
      map(s => (s.learningState.find(l => l.letter.lowercase === this.letter.lowercase) || { letter: this.letter, timesLearned: 0})));
  }
}
