import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ExerciseState, ExerciseType, exerciseStart, questionFinished, resetApp, returnToMenu } from './state/exercise.state';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  state$: Observable<ExerciseState>;
  exerciseType = ExerciseType;
  array = Array;
  // public exerciseWords = themes.find(list => list.theme === 'Colors')?.list ?? this.excerciseLetters;

  constructor(private readonly store: Store<{state: ExerciseState}>){
    this.state$ = store.select('state');
  }

  public onStartButtonClicked() {
    this.store.dispatch(exerciseStart());
  }

  public onExerciseFinished() {
    this.store.dispatch(questionFinished());
  }

  public onMenuButtonClicked() {
    if (confirm('Weet je zeker dat je de oefening wilt afbreken?')) {
      this.store.dispatch(returnToMenu());
    }
  }

  public onResetButtonClicked() {
    if (confirm('Weet je zeker dat je je voorgang wilt resetten?')) {
      this.store.dispatch(resetApp());
    }
  }
}
