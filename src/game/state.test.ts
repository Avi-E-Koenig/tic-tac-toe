import { describe, expect, it } from 'vitest';
import { initialState, isCpuTurn, reducer, turnOf } from './state';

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

describe('ending a round', () => {
  function playAll(moves: number[]) {
    let state = reducer(initialState, { type: 'startGame', mode: 'player' });
    for (const index of moves) state = reducer(state, { type: 'play', index });
    return state;
  }

  it('scores a win for the winner', () => {
    expect(playAll([0, 3, 1, 4, 2]).scores).toEqual({ x: 1, o: 0, ties: 0 });
  });

  it('scores a tie', () => {
    // x o x / x o o / o x x
    expect(playAll([0, 1, 2, 4, 3, 5, 7, 6, 8]).scores).toEqual({ x: 0, o: 0, ties: 1 });
  });

  it('next round clears the board, keeps scores, and hands the first turn to O', () => {
    const next = reducer(playAll([0, 3, 1, 4, 2]), { type: 'nextRound' });
    expect(next.board.every((cell) => cell === null)).toBe(true);
    expect(next.scores.x).toBe(1);
    expect(turnOf(next)).toBe('o');
  });

  it('quit returns to the menu, and a new game resets the scores', () => {
    const menu = reducer(playAll([0, 3, 1, 4, 2]), { type: 'quit' });
    expect(menu.screen).toBe('menu');
    expect(reducer(menu, { type: 'startGame', mode: 'cpu' }).scores).toEqual({
      x: 0,
      o: 0,
      ties: 0,
    });
  });
});

describe('restart', () => {
  const started = reducer(initialState, { type: 'startGame', mode: 'player' });
  const midRound = [4, 0, 8].reduce((state, index) => reducer(state, { type: 'play', index }), {
    ...started,
    scores: { x: 2, o: 1, ties: 3 },
  });

  it('asks before restarting, and cancel keeps the game', () => {
    const asking = reducer(midRound, { type: 'askRestart' });
    expect(asking.confirmingRestart).toBe(true);
    const cancelled = reducer(asking, { type: 'cancelRestart' });
    expect(cancelled).toEqual(midRound);
  });

  it('clears the board but keeps the scores and the round', () => {
    const restarted = reducer(reducer(midRound, { type: 'askRestart' }), { type: 'restart' });
    expect(restarted.board.every((cell) => cell === null)).toBe(true);
    expect(restarted.scores).toEqual({ x: 2, o: 1, ties: 3 });
    expect(restarted.round).toBe(midRound.round);
    expect(restarted.confirmingRestart).toBe(false);
  });
});

describe('against the CPU', () => {
  // Player 1 picks O, so the CPU is X and opens round 1.
  const vsCpu = reducer(reducer(initialState, { type: 'pickMark', mark: 'o' }), {
    type: 'startGame',
    mode: 'cpu',
  });

  it('waits for the CPU when it is its turn', () => {
    expect(isCpuTurn(vsCpu)).toBe(true);
    expect(reducer(vsCpu, { type: 'play', index: 0 })).toBe(vsCpu);
  });

  it('lets the CPU move, then hands the turn back', () => {
    const afterCpu = reducer(vsCpu, { type: 'cpuPlay' });
    expect(afterCpu.board.filter(Boolean)).toEqual(['x']);
    expect(isCpuTurn(afterCpu)).toBe(false);
    expect(reducer(afterCpu, { type: 'cpuPlay' })).toBe(afterCpu);
  });

  it('does not move while the restart dialog is open', () => {
    const asking = reducer(vsCpu, { type: 'askRestart' });
    expect(isCpuTurn(asking)).toBe(false);
  });
});
