// Bonus 1: keep the whole game in localStorage so a refresh resumes it exactly.
import type { Cell, Mark } from './rules';
import { type GameState, initialState } from './state';

const KEY = 'tic-tac-toe:state:v1';

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

const isMark = (value: unknown): value is Mark => value === 'x' || value === 'o';
const isCount = (value: unknown): value is number => Number.isInteger(value) && Number(value) >= 0;

/**
 * Saved state merged over the defaults, field by field. Anything missing or malformed
 * (old format, hand-edited, corrupt JSON) falls back to the default for that field.
 */
export function loadState(storage: StorageLike): GameState {
  let saved: Record<string, unknown>;
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return initialState;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return initialState;
    saved = parsed as Record<string, unknown>;
  } catch {
    return initialState;
  }

  const board = saved.board;
  const validBoard =
    Array.isArray(board) &&
    board.length === 9 &&
    board.every((cell: unknown) => cell === null || isMark(cell));
  const scores = saved.scores as Record<string, unknown> | undefined;
  const validScores = !!scores && isCount(scores.x) && isCount(scores.o) && isCount(scores.ties);
  const lastMove = saved.lastMove;

  return {
    screen: saved.screen === 'game' ? 'game' : 'menu',
    player1Mark: isMark(saved.player1Mark) ? saved.player1Mark : initialState.player1Mark,
    mode: saved.mode === 'player' ? 'player' : 'cpu',
    board: validBoard ? (board as Cell[]) : initialState.board,
    round: isCount(saved.round) && saved.round >= 1 ? saved.round : initialState.round,
    scores: validScores ? (scores as GameState['scores']) : initialState.scores,
    confirmingRestart: saved.confirmingRestart === true,
    lastMove:
      validBoard && isCount(lastMove) && lastMove < 9 && board[lastMove] !== null ? lastMove : null,
  };
}

export function saveState(storage: StorageLike, state: GameState): void {
  try {
    storage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode): the game still works, it just won't resume.
  }
}
