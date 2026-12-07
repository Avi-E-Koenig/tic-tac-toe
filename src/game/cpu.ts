// Unbeatable CPU: full minimax search (the tree is tiny: at most 9! positions).
import { type Board, type Mark, emptyCells, otherMark, placeMark, roundResult } from './rules';

// Among equally good moves, prefer centre, then corners, then edges, so play looks natural.
const PREFERENCE = [4, 0, 2, 6, 8, 1, 3, 5, 7];

/** Score of `board` for `cpu` with `toMove` to play: +10 win, -10 loss, sooner wins weigh more. */
function minimax(board: Board, cpu: Mark, toMove: Mark, depth: number): number {
  const result = roundResult(board);
  if (result?.kind === 'tie') return 0;
  if (result?.kind === 'win') return result.mark === cpu ? 10 - depth : depth - 10;

  const scores = emptyCells(board).map((index) =>
    minimax(placeMark(board, index, toMove), cpu, otherMark(toMove), depth + 1),
  );
  return toMove === cpu ? Math.max(...scores) : Math.min(...scores);
}

/** The CPU's move for `board` when it plays `cpu` and it is its turn. */
export function bestMove(board: Board, cpu: Mark): number {
  const free = PREFERENCE.filter((index) => board[index] === null);
  if (free.length === 0) throw new Error('No move left');

  let best = free[0];
  let bestScore = -Infinity;
  for (const index of free) {
    const score = minimax(placeMark(board, index, cpu), cpu, otherMark(cpu), 1);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  }
  return best;
}
