import { describe, expect, it } from 'vitest';
import { initialState, reducer } from './state';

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
