// Text for the screen reader status region, derived from the game state.
import { type Mark, firstMarkOfRound, roundResult } from './rules';
import { type GameState, turnOf } from './state';

/** "You placed O" / "CPU placed X" against the computer; just "X placed" between two players. */
function placedBy(mark: Mark, state: GameState): string {
  const letter = mark.toUpperCase();
  if (state.mode === 'player') return `${letter} placed`;
  return `${mark === state.player1Mark ? 'You' : 'CPU'} placed ${letter}`;
}

function position(index: number): string {
  return `row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}`;
}

function nextTurn(state: GameState): string {
  const mark = turnOf(state);
  if (state.mode === 'cpu') return mark === state.player1Mark ? 'Your turn.' : 'CPU’s turn.';
  return `${mark.toUpperCase()}’s turn.`;
}

/** Same order and names as the scoreboard: "Score: X (you) 1, ties 0, O (CPU) 0." */
function scoreLine(state: GameState): string {
  const name = (mark: Mark) => {
    const isPlayer1 = mark === state.player1Mark;
    const owner = state.mode === 'cpu' ? (isPlayer1 ? 'you' : 'CPU') : isPlayer1 ? 'P1' : 'P2';
    return `${mark.toUpperCase()} (${owner})`;
  };
  const { x, o, ties } = state.scores;
  return `Score: ${name('x')} ${x}, ties ${ties}, ${name('o')} ${o}.`;
}

export function announcement(state: GameState): string {
  if (state.screen !== 'game') return '';
  if (state.lastMove === null) {
    return `Round ${state.round}. ${firstMarkOfRound(state.round).toUpperCase()} goes first. ${nextTurn(state)}`;
  }
  const mark = state.board[state.lastMove] as Mark;
  const placed = `${placedBy(mark, state)} at ${position(state.lastMove)}.`;
  // When the move ends the round, the result dialog announces the outcome; the status adds
  // the new score, which the scoreboard updates silently.
  return roundResult(state.board)
    ? `${placed} ${scoreLine(state)}`
    : `${placed} ${nextTurn(state)}`;
}
