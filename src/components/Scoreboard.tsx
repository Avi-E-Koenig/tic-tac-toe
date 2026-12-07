import type { Mark } from '../game/rules';
import type { Mode, Scores } from '../game/state';

type Props = { scores: Scores; mode: Mode; player1Mark: Mark };

/** "YOU"/"CPU" against the computer, "P1"/"P2" between two players. */
function owner(mark: Mark, mode: Mode, player1Mark: Mark): string {
  const isPlayer1 = mark === player1Mark;
  if (mode === 'cpu') return isPlayer1 ? 'You' : 'CPU';
  return isPlayer1 ? 'P1' : 'P2';
}

export function Scoreboard({ scores, mode, player1Mark }: Props) {
  return (
    <dl className="scoreboard">
      <div className="score score--x">
        <dt>X ({owner('x', mode, player1Mark)})</dt>
        <dd>{scores.x}</dd>
      </div>
      <div className="score score--ties">
        <dt>Ties</dt>
        <dd>{scores.ties}</dd>
      </div>
      <div className="score score--o">
        <dt>O ({owner('o', mode, player1Mark)})</dt>
        <dd>{scores.o}</dd>
      </div>
    </dl>
  );
}
