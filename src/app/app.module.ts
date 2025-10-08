import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AlphabetPageComponent } from './component/alphabet-page/alphabet-page.component';
import { LetterComponent } from './component/letter/letter.component';
import { MatchingExcerciseComponent } from './component/exercises/matching-excercise/matching-excercise.component';
import { IntroductionExerciseComponent } from './component/exercises/introduction-exercise/introduction-exercise.component';

@NgModule({
  declarations: [
    AppComponent,
    AlphabetPageComponent,
    LetterComponent,
    MatchingExcerciseComponent,
    IntroductionExerciseComponent
  ],
  imports: [
    BrowserModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
