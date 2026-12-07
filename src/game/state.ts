// The app's state machine as a pure reducer, so every transition can be unit-tested.
import type { Mark } from './rules';

export type Mode = 'cpu' | 'player';

export type GameState = {
  screen: 'menu' | 'game';
  /** Mark chosen on the menu for player 1; player 2 (or the CPU) gets the other one. */
  player1Mark: Mark;
  mode: Mode;
};

export type Action = { type: 'pickMark'; mark: Mark } | { type: 'startGame'; mode: Mode };

export const initialState: GameState = {
  screen: 'menu',
  player1Mark: 'o', // the design's menu shows O selected
  mode: 'cpu',
};

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'pickMark':
      return { ...state, player1Mark: action.mark };
    case 'startGame':
      return { ...state, screen: 'game', mode: action.mode };
  }
}
