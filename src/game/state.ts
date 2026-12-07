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
import { bestMove } from './cpu';

export type Mode = 'cpu' | 'player';

export type GameState = {
  screen: 'menu' | 'game';
  /** Mark chosen on the menu for player 1; player 2 (or the CPU) gets the other one. */
  player1Mark: Mark;
  mode: Mode;
  board: Board;
  /** 1-based; decides who opens the round (X on odd rounds). */
  round: number;
  scores: Scores;
  /** The "Restart game?" dialog is open. */
  confirmingRestart: boolean;
  /** Cell of the latest move this round, for the screen reader announcement. */
  lastMove: number | null;
};

export type Scores = { x: number; o: number; ties: number };

export type Action =
  | { type: 'pickMark'; mark: Mark }
  | { type: 'startGame'; mode: Mode }
  | { type: 'play'; index: number }
  | { type: 'cpuPlay' }
  | { type: 'nextRound' }
  | { type: 'quit' }
  | { type: 'askRestart' }
  | { type: 'cancelRestart' }
  | { type: 'restart' };

const noScores: Scores = { x: 0, o: 0, ties: 0 };

export const initialState: GameState = {
  screen: 'menu',
  player1Mark: 'o', // the design's menu shows O selected
  mode: 'cpu',
  board: emptyBoard(),
  round: 1,
  scores: noScores,
  confirmingRestart: false,
  lastMove: null,
};

/** True when the computer should move now (vs-CPU game, its turn, round still on, no dialog). */
export function isCpuTurn(state: GameState): boolean {
  return (
    state.screen === 'game' &&
    state.mode === 'cpu' &&
    !state.confirmingRestart &&
    roundResult(state.board) === null &&
    turnOf(state) !== state.player1Mark
  );
}

/** Whose turn it is in the current round. */
export function turnOf(state: GameState): Mark {
  return currentMark(state.board, firstMarkOfRound(state.round));
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'pickMark':
      return { ...state, player1Mark: action.mark };
    case 'startGame':
      return {
        ...state,
        screen: 'game',
        mode: action.mode,
        board: emptyBoard(),
        round: 1,
        scores: noScores,
        lastMove: null,
      };
    case 'play':
      // Ignore taken cells, finished rounds, and clicks while the CPU is to move.
      if (state.board[action.index] !== null || roundResult(state.board) || isCpuTurn(state)) {
        return state;
      }
      return move(state, action.index);
    case 'cpuPlay':
      return isCpuTurn(state) ? move(state, bestMove(state.board, turnOf(state))) : state;
    case 'nextRound':
      return { ...state, board: emptyBoard(), round: state.round + 1, lastMove: null };
    case 'quit':
      return { ...state, screen: 'menu' };
    case 'askRestart':
      return { ...state, confirmingRestart: true };
    case 'cancelRestart':
      return { ...state, confirmingRestart: false };
    case 'restart':
      // Replays the current round from an empty board; scores are kept (user decision).
      return { ...state, board: emptyBoard(), confirmingRestart: false, lastMove: null };
  }
}

function move(state: GameState, index: number): GameState {
  const board = placeMark(state.board, index, turnOf(state));
  return { ...state, board, scores: addResult(state.scores, board), lastMove: index };
}

/** Count the round once, on the move that ends it. */
function addResult(scores: Scores, board: Board): Scores {
  const result = roundResult(board);
  if (!result) return scores;
  if (result.kind === 'tie') return { ...scores, ties: scores.ties + 1 };
  return { ...scores, [result.mark]: scores[result.mark] + 1 };
}
