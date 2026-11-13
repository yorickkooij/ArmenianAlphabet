import { Letter, armenianAlphabet, shuffle } from "../model/alphabet.model"
import {effect} from '@angular/core';
import {signalStore, withState, withMethods, withHooks, patchState, getState} from '@ngrx/signals';

const storageKey = 'appState';

export const maxTimesLearned = 4;

export enum ExerciseType {
    IntroduceLetter = 'IntroduceLetter',
    MatchLetters = 'MatchLetters',
    MatchCapitals = 'MatchCapitals'
}
export type LetterState = {letter: Letter, timesLearned: number}
export type LearningState = LetterState[];

export type ExercisePage = {
  type: ExerciseType
  letters: Letter[]
}

export type ExerciseState = {
  learningState: LearningState;
  currentLetters: Letter[]
  currentExercise: ExercisePage[],
  currentPage: number
}

// Initial app state
export const initialState: ExerciseState = {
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
  withHooks({
    onInit(store) {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
        if (saved) {
          // Old saves stored a single letter on intro pages instead of an array.
          saved.currentExercise?.forEach((page: ExercisePage) => page.letters = [page.letters].flat());
          const keys = Object.keys(getState(store)).filter(key => saved[key] !== undefined);
          patchState(store, Object.fromEntries(keys.map(key => [key, saved[key]])));
        }
      } catch (e) {
        console.error('Could not load saved progress', e); // corrupt data or storage blocked: start fresh
      }
      effect(() => {
        const state = getState(store);
        try {
          localStorage.setItem(storageKey, JSON.stringify(state));
        } catch (e) {
          console.error('Could not save progress', e);
        }
      });
    }
  })
);

export function startExerciseState(state: ExerciseState): ExerciseState {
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
    letter => timesLearned(state, letter) === 0
  ).map(
    neverLearnedLetter => ({type: ExerciseType.IntroduceLetter, letters: [neverLearnedLetter]})
  );
  // Then a round of capitals
  newState.currentExercise.push({type: ExerciseType.MatchCapitals, letters: newState.currentLetters});
  // Then match the latin letters
  newState.currentExercise.push({type: ExerciseType.MatchLetters, letters: newState.currentLetters});

  return {...newState, currentPage: 0};
}

export function finishedExerciseState(state: ExerciseState): ExerciseState {
  // Don't finish when the last exercise was not finished properly.
  if (state.currentPage < (state.currentExercise.length - 1)) {
    return {...state, currentPage: state.currentPage + 1};
  }
  const includesLetter =
    (letterState: LetterState) => state.currentLetters.some(l => l.name === letterState.letter.name);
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

// Match by name: saved state holds JSON copies of letters, never the same objects as armenianAlphabet.
function timesLearned(state: ExerciseState, letter: Letter): number {
  return state.learningState.find(l => l.letter.name === letter.name)?.timesLearned ?? 0;
}

// Letters still to learn first, topped up with learned ones. Always returns armenianAlphabet objects.
function pickLettersToLearn(state: ExerciseState, n: number): Letter[] {
  const toLearn = armenianAlphabet.filter(l => timesLearned(state, l) < maxTimesLearned);
  const learned = armenianAlphabet.filter(l => !toLearn.includes(l));
  return [...shuffle(toLearn), ...shuffle(learned)].slice(0, n);
}
