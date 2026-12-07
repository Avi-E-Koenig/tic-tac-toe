import type { Mark, RoundResult } from '../game/rules';
import type { Mode } from '../game/state';
import { Modal } from './Modal';

type Props = {
  result: RoundResult | null;
  mode: Mode;
  player1Mark: Mark;
  onQuit: () => void;
  onNextRound: () => void;
};

function winnerLabel(winner: Mark, mode: Mode, player1Mark: Mark): string {
  const player1Won = winner === player1Mark;
  if (mode === 'cpu') return player1Won ? 'You won!' : 'Oh no, you lost…';
  return player1Won ? 'Player 1 wins!' : 'Player 2 wins!';
}

export function ResultModal({ result, mode, player1Mark, onQuit, onNextRound }: Props) {
  return (
    <Modal open={result !== null} labelledBy="result-title">
      {result?.kind === 'win' && (
        <p className="modal__label">{winnerLabel(result.mark, mode, player1Mark)}</p>
      )}
      {result?.kind === 'win' ? (
        <h2 id="result-title" className={`modal__title modal__title--${result.mark}`}>
          <span className={`modal__mark modal__mark--${result.mark}`} aria-hidden="true" />
          <span className="visually-hidden">{result.mark.toUpperCase()}</span> takes the round
        </h2>
      ) : (
        <h2 id="result-title" className="modal__title">
          Round tied
        </h2>
      )}
      <div className="modal__actions">
        <button type="button" className="button button--silver" onClick={onQuit}>
          Quit
        </button>
        <button type="button" className="button button--amber" onClick={onNextRound} data-autofocus>
          Next round
        </button>
      </div>
    </Modal>
  );
}
