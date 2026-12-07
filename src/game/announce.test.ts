import { describe, expect, it } from 'vitest';
import { announcement } from './announce';
import { initialState, reducer } from './state';

describe('announcement', () => {
  it('names the opening player at the start of a round', () => {
    const state = reducer(initialState, { type: 'startGame', mode: 'player' });
    expect(announcement(state)).toBe('Round 1. X goes first. X’s turn.');
  });

  it('describes a move and the next turn between two players', () => {
    let state = reducer(initialState, { type: 'startGame', mode: 'player' });
    state = reducer(state, { type: 'play', index: 5 });
    expect(announcement(state)).toBe('X placed at row 2, column 3. O’s turn.');
  });

  it('speaks of "you" and the CPU in a CPU game', () => {
    let state = reducer(initialState, { type: 'pickMark', mark: 'o' });
    state = reducer(state, { type: 'startGame', mode: 'cpu' });
    state = reducer(state, { type: 'cpuPlay' });
    expect(announcement(state)).toBe('CPU placed X at row 2, column 2. Your turn.');
  });

  it('adds the updated score when a move ends the round', () => {
    let state = reducer(initialState, { type: 'startGame', mode: 'player' });
    for (const index of [0, 3, 1, 4, 2]) state = reducer(state, { type: 'play', index });
    expect(announcement(state)).toBe(
      'X placed at row 1, column 3. Score: X (P2) 1, ties 0, O (P1) 0.',
    );
  });
});
