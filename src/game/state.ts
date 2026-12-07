// The app's state machine as a pure reducer, so every transition can be unit-tested.
import {
  type Board,
  type Mark,
  currentMark,
  emptyBoard,
  firstMarkOfRound,
  placeMark,
  roundResult,
} from './rules';

export type Mode = 'cpu' | 'player';

export type GameState = {
  screen: 'menu' | 'game';
  /** Mark chosen on the menu for player 1; player 2 (or the CPU) gets the other one. */
  player1Mark: Mark;
  mode: Mode;
  board: Board;
  /** 1-based; decides who opens the round (X on odd rounds). */
  round: number;
};

export type Action =
  | { type: 'pickMark'; mark: Mark }
  | { type: 'startGame'; mode: Mode }
  | { type: 'play'; index: number };

export const initialState: GameState = {
  screen: 'menu',
  player1Mark: 'o', // the design's menu shows O selected
  mode: 'cpu',
  board: emptyBoard(),
  round: 1,
};

/** Whose turn it is in the current round. */
export function turnOf(state: GameState): Mark {
  return currentMark(state.board, firstMarkOfRound(state.round));
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'pickMark':
      return { ...state, player1Mark: action.mark };
    case 'startGame':
      return { ...state, screen: 'game', mode: action.mode, board: emptyBoard(), round: 1 };
    case 'play': {
      // Ignore clicks on taken cells and after the round has ended.
      if (state.board[action.index] !== null || roundResult(state.board)) return state;
      return { ...state, board: placeMark(state.board, action.index, turnOf(state)) };
    }
  }
}
