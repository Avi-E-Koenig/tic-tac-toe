import { describe, expect, it } from 'vitest';
import { initialState, reducer, turnOf } from './state';

describe('menu', () => {
  it('starts on the menu', () => {
    expect(initialState.screen).toBe('menu');
  });

  it('records player 1 mark', () => {
    expect(reducer(initialState, { type: 'pickMark', mark: 'x' }).player1Mark).toBe('x');
  });

  it('starts a game in the chosen mode', () => {
    const state = reducer(initialState, { type: 'startGame', mode: 'player' });
    expect(state).toMatchObject({ screen: 'game', mode: 'player' });
  });
});

describe('playing a round', () => {
  const started = reducer(initialState, { type: 'startGame', mode: 'player' });

  it('lets X open the first round, then alternates turns', () => {
    expect(turnOf(started)).toBe('x');
    const afterX = reducer(started, { type: 'play', index: 4 });
    expect(afterX.board[4]).toBe('x');
    expect(turnOf(afterX)).toBe('o');
  });

  it('ignores a taken cell', () => {
    const afterX = reducer(started, { type: 'play', index: 4 });
    expect(reducer(afterX, { type: 'play', index: 4 })).toBe(afterX);
  });

  it('ignores moves once the round is won', () => {
    let state = started;
    for (const index of [0, 3, 1, 4, 2]) state = reducer(state, { type: 'play', index });
    expect(reducer(state, { type: 'play', index: 8 })).toBe(state);
  });
});
