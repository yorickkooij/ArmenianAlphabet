import {Component, inject} from '@angular/core';
import {ExerciseStore, ExerciseType} from './state/exercise.state';
import {AlphabetPage} from "./component/alphabet-page/alphabet-page";
import {
  IntroductionExercise
} from "./component/exercises/introduction-exercise/introduction-exercise";
import {MatchingExcercise} from "./component/exercises/matching-excercise/matching-excercise";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    AlphabetPage,
    IntroductionExercise,
    MatchingExcercise
  ]
})
export class AppComponent {
  protected readonly store = inject(ExerciseStore);
  exerciseType = ExerciseType;
  array = Array;

  public onStartButtonClicked() {
    this.store.exerciseStart();
  }

  public onExerciseFinished() {
    this.store.questionFinished();
  }

  public onMenuButtonClicked() {
    if (confirm('Weet je zeker dat je de oefening wilt afbreken?')) {
      this.store.returnToMenu();
    }
  }

  public onResetButtonClicked() {
    if (confirm('Weet je zeker dat je je voorgang wilt resetten?')) {
      this.store.resetApp();
    }
  }
}
