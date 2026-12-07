import { describe, expect, it } from 'vitest';
import {
  type Board,
  currentMark,
  emptyBoard,
  emptyCells,
  firstMarkOfRound,
  placeMark,
  roundResult,
} from './rules';

/** Board from a 9-character string: x, o or '.' for empty. */
function board(cells: string): Board {
  return [...cells].map((c) => (c === '.' ? null : (c as 'x' | 'o')));
}

describe('firstMarkOfRound', () => {
  it('starts with X and alternates every round', () => {
    expect([1, 2, 3, 4].map(firstMarkOfRound)).toEqual(['x', 'o', 'x', 'o']);
  });
});

describe('currentMark', () => {
  it('is the starter on an empty board, then alternates', () => {
    expect(currentMark(emptyBoard(), 'o')).toBe('o');
    expect(currentMark(board('o........'), 'o')).toBe('x');
    expect(currentMark(board('o.x......'), 'o')).toBe('o');
  });
});

describe('placeMark', () => {
  it('returns a new board with the mark placed', () => {
    const start = emptyBoard();
    const next = placeMark(start, 4, 'x');
    expect(next[4]).toBe('x');
    expect(start[4]).toBeNull();
  });

  it('refuses a taken cell', () => {
    expect(() => placeMark(board('x........'), 0, 'o')).toThrow();
  });
});

describe('roundResult', () => {
  it('is null while the round is in play', () => {
    expect(roundResult(board('xo.......'))).toBeNull();
  });

  it.each([
    ['row', 'xxxoo....', [0, 1, 2]],
    ['column', 'oxxo..o..', [0, 3, 6]],
    ['diagonal', 'xo.ox...x', [0, 4, 8]],
    ['anti-diagonal', 'xxo.o.o.x', [2, 4, 6]],
  ])('finds a win on a %s', (_, cells, line) => {
    const result = roundResult(board(cells));
    expect(result).toMatchObject({ kind: 'win', line });
  });

  it('reports a tie on a full board with no line', () => {
    expect(roundResult(board('xoxxoooxx'))).toEqual({ kind: 'tie' });
  });

  it('prefers a win over a tie when the last move completes a line', () => {
    expect(roundResult(board('xoxoxoxxo'))).toMatchObject({ kind: 'win', mark: 'x' });
  });
});

describe('emptyCells', () => {
  it('lists the free indexes', () => {
    expect(emptyCells(board('x.o.x.o.x'))).toEqual([1, 3, 5, 7]);
  });
});
