import { Letter, armenianAlphabet, randomLetters } from "../model/alphabet.model"
import {signalStore, withState, withMethods, patchState} from '@ngrx/signals';
import {withStorage} from "@larscom/ngrx-signals-storage";

export const maxTimesLearned = 4;

export enum ExerciseType {
    IntroduceLetter = 'IntroduceLetter',
    MatchLetters = 'MatchLetters',
    MatchCapitals = 'MatchCapitals'
}
export type LetterState = {letter: Letter, timesLearned: number}
export type LearningState = LetterState[];

export type ExercisePage<T extends ExerciseType> = {
  type: T
  letters: T extends ExerciseType.IntroduceLetter ? Letter : Letter[]
}

export type ExerciseState = {
  learningState: LearningState;
  currentLetters: Letter[]
  currentExercise: ExercisePage<any>[],
  currentPage: number
}

// Initial app state
const initialState: ExerciseState = {
  learningState: armenianAlphabet.map(letter => ({letter, timesLearned: 0})),
  currentLetters: [],
  currentExercise: [],
  currentPage: 0
}

// Signal Store
export const ExerciseStore = signalStore(
  { providedIn: 'root' },
  withState<ExerciseState>(initialState),
  withMethods(
    store => ({
      exerciseStart: () => patchState(store, startExerciseState),
      questionFinished: () => patchState(store, finishedExerciseState),
      returnToMenu: () => patchState(store, abortExerciseState),
      resetApp: () => patchState(store, () => initialState)
    })
  ),
  withStorage('appState', () => sessionStorage)
);

function startExerciseState(state: ExerciseState): ExerciseState {
  // Don't start when the last exercise was not finished properly.
  if (state.currentLetters.length || state.currentExercise.length || state.currentPage) {
    console.error('Could not start exercise, current state:', state);
    return state;
  }
  let newState = {...state};
  // Set new letters
  newState.currentLetters = pickLettersToLearn(state, 5)

  // Create some exercises, starting with introducing unknown letters
  newState.currentExercise = newState.currentLetters.filter(
    letter => state.learningState.find(
      letterState => letterState.letter === letter && letterState.timesLearned === 0
    )
  ).map(
    neverLearnedLetter => ({type: ExerciseType.IntroduceLetter, letters: neverLearnedLetter})
  );
  // Then a round of capitals
  newState.currentExercise.push({type: ExerciseType.MatchCapitals, letters: newState.currentLetters});
  // Then match the latin letters
  newState.currentExercise.push({type: ExerciseType.MatchLetters, letters: newState.currentLetters});

  return {...newState, currentPage: 0};
}

function finishedExerciseState(state: ExerciseState): ExerciseState {
  // Don't finish when the last exercise was not finished properly.
  if (state.currentPage < (state.currentExercise.length - 1)) {
    return {...state, currentPage: state.currentPage + 1};
  }
  const includesLetter =
    (letterState: LetterState) => state.currentLetters.includes(letterState.letter);
  // Update the amount of times learned for the letters in the current exercise
  const oldLetterStates = state.learningState.filter(
    letterState => !includesLetter(letterState)
  );
  const newLetterStates = state.learningState.filter(includesLetter)
    .map(letterState => (
      {letter: letterState.letter, timesLearned: Math.min(maxTimesLearned, letterState.timesLearned + 1)}
    ));
  return {
    ...initialState,
    learningState: [...oldLetterStates, ...newLetterStates],
  }
}

function abortExerciseState(state: ExerciseState): ExerciseState {
  return {...state, currentLetters: [], currentExercise: [], currentPage: 0}
}

// Helper functions

function pickLettersToLearn(state: ExerciseState, n: number): Letter[] {
  const lettersToLearn = state.learningState.filter( l => l.timesLearned < maxTimesLearned);
  if (n > armenianAlphabet.length) {
    n = armenianAlphabet.length;
  }
  if (lettersToLearn.length < n) {
    const extraLetters = randomLetters(
      5 - lettersToLearn.length,
      armenianAlphabet.filter(l => lettersToLearn.findIndex(x => x.letter === l) < 0)
    );
    return [...extraLetters, ...lettersToLearn.map(l => l.letter)];
  } else {
    return randomLetters(5, lettersToLearn.map(l => l.letter))
  }
}
