// Pure Tic Tac Toe rules: no React, no DOM, so they can be unit-tested on their own.

export type Mark = 'x' | 'o';
export type Cell = Mark | null;
/** 9 cells, row by row: index = row * 3 + column. */
export type Board = readonly Cell[];

export type RoundResult = { kind: 'win'; mark: Mark; line: readonly number[] } | { kind: 'tie' };

const LINES: readonly (readonly number[])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function emptyBoard(): Board {
  return Array<Cell>(9).fill(null);
}

export function otherMark(mark: Mark): Mark {
  return mark === 'x' ? 'o' : 'x';
}

/** X starts round 1; the first turn then alternates every round. */
export function firstMarkOfRound(round: number): Mark {
  return round % 2 === 1 ? 'x' : 'o';
}

/** Whose turn it is, given who started the round. */
export function currentMark(board: Board, starter: Mark): Mark {
  const moves = board.filter((cell) => cell !== null).length;
  return moves % 2 === 0 ? starter : otherMark(starter);
}

export function placeMark(board: Board, index: number, mark: Mark): Board {
  if (board[index] !== null) throw new Error(`Cell ${index} is already taken`);
  return board.map((cell, i) => (i === index ? mark : cell));
}

/** The finished round's result, or null while the round is still in play. */
export function roundResult(board: Board): RoundResult | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) return { kind: 'win', mark, line };
  }
  return board.every((cell) => cell !== null) ? { kind: 'tie' } : null;
}

export function emptyCells(board: Board): number[] {
  return board.flatMap((cell, i) => (cell === null ? [i] : []));
}
