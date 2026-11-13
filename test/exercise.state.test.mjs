// Run with `npm test`: esbuild bundles the TypeScript, node:test runs it.
import '@angular/compiler'; // the store's imports need JIT outside an Angular build
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, startExerciseState, finishedExerciseState, maxTimesLearned } from '../src/app/state/exercise.state.ts';

// Saved state comes back from localStorage as fresh objects.
const reload = state => JSON.parse(JSON.stringify(state));
const finish = state => finishedExerciseState({ ...state, currentPage: state.currentExercise.length - 1 });
const learned = (state, name) => state.learningState.find(l => l.letter.name === name).timesLearned;

test('progress is recorded when the page is reloaded mid-exercise', () => {
  const started = reload(startExerciseState(reload(initialState)));
  const done = finish(started);
  assert.equal(done.currentExercise.length, 0);
  for (const letter of started.currentLetters) assert.equal(learned(done, letter.name), 1);
  assert.equal(done.learningState.reduce((sum, l) => sum + l.timesLearned, 0), 5);
});

test('late game picks 5 different letters including the unfinished ones', () => {
  const state = reload(initialState);
  state.learningState.forEach(l => l.timesLearned = ['Ben', 'Et'].includes(l.letter.name) ? 1 : maxTimesLearned);
  const names = startExerciseState(reload(state)).currentLetters.map(l => l.name);
  assert.equal(new Set(names).size, 5);
  assert.ok(names.includes('Ben') && names.includes('Et'));
});
