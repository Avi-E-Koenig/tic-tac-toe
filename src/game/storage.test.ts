import { describe, expect, it } from 'vitest';
import { initialState, reducer } from './state';
import { loadState, saveState } from './storage';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('storage', () => {
  it('starts fresh when nothing is saved', () => {
    expect(loadState(memoryStorage())).toBe(initialState);
  });

  it('round-trips a game in progress', () => {
    const storage = memoryStorage();
    let state = reducer(initialState, { type: 'startGame', mode: 'player' });
    state = reducer(state, { type: 'play', index: 4 });
    state = reducer(state, { type: 'askRestart' });
    saveState(storage, state);
    expect(loadState(storage)).toEqual(state);
  });

  it('ignores corrupt JSON', () => {
    expect(loadState(memoryStorage({ 'tic-tac-toe:state:v1': '{oops' }))).toBe(initialState);
  });

  it('keeps valid fields and defaults the malformed ones', () => {
    const saved = JSON.stringify({
      screen: 'game',
      mode: 'player',
      board: ['x', 'nope'],
      scores: { x: 3, o: -1, ties: 0 },
    });
    const state = loadState(memoryStorage({ 'tic-tac-toe:state:v1': saved }));
    expect(state).toMatchObject({ screen: 'game', mode: 'player' });
    expect(state.board).toEqual(initialState.board);
    expect(state.scores).toEqual(initialState.scores);
  });

  it('survives a storage that throws', () => {
    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadState(broken)).toBe(initialState);
    expect(() => saveState(broken, initialState)).not.toThrow();
  });
});
