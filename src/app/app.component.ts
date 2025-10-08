import {Component, inject} from '@angular/core';
import {ExerciseStore, ExerciseType} from './state/exercise.state';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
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
