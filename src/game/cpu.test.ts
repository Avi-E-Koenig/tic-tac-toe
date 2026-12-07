import { describe, expect, it } from 'vitest';
import { bestMove } from './cpu';
import {
  type Board,
  type Mark,
  emptyBoard,
  emptyCells,
  otherMark,
  placeMark,
  roundResult,
} from './rules';

function board(cells: string): Board {
  return [...cells].map((c) => (c === '.' ? null : (c as Mark)));
}

describe('bestMove', () => {
  it('takes a winning move', () => {
    expect(bestMove(board('oo.xx....'), 'o')).toBe(2);
  });

  it('blocks the opponent', () => {
    expect(bestMove(board('xx..o....'), 'o')).toBe(2);
  });

  it('wins rather than blocks', () => {
    expect(bestMove(board('xx.oo....'), 'o')).toBe(5);
  });

  it('opens in the centre', () => {
    expect(bestMove(emptyBoard(), 'x')).toBe(4);
  });

  it('never loses, whatever the opponent plays', () => {
    // Walk every possible opponent reply, with the CPU playing either mark.
    function explore(state: Board, toMove: Mark, cpu: Mark): void {
      const result = roundResult(state);
      if (result) {
        expect(result.kind === 'win' && result.mark !== cpu).toBe(false);
        return;
      }
      if (toMove === cpu) {
        explore(placeMark(state, bestMove(state, cpu), cpu), otherMark(cpu), cpu);
      } else {
        for (const index of emptyCells(state)) {
          explore(placeMark(state, index, toMove), cpu, cpu);
        }
      }
    }
    explore(emptyBoard(), 'x', 'x');
    explore(emptyBoard(), 'x', 'o');
  });
});
