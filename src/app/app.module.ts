import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AlphabetPageComponent } from './component/alphabet-page/alphabet-page.component';
import { LetterComponent } from './component/letter/letter.component';
import { MatchingExcerciseComponent } from './component/exercises/matching-excercise/matching-excercise.component';
import { StoreModule } from '@ngrx/store';
import { exerciseReducer } from './state/exercise.state';
import { IntroductionExerciseComponent } from './component/exercises/introduction-exercise/introduction-exercise.component';
import { storageSyncMetaReducer } from 'ngrx-store-persist';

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
    StoreModule.forRoot({state: exerciseReducer}, {metaReducers: [storageSyncMetaReducer]})
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
