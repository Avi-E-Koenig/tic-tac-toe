import logo from '../../assets/logo.svg';
import restartIcon from '../../assets/icon-restart.svg';
import { roundResult } from '../game/rules';
import { type GameState, turnOf } from '../game/state';
import { Board } from './Board';
import { RestartModal } from './RestartModal';
import { ResultModal } from './ResultModal';
import { Scoreboard } from './Scoreboard';

type Props = {
  state: GameState;
  announcement: string;
  /** While the CPU is thinking, the board doesn't accept moves. */
  cpuToMove: boolean;
  onPlay: (index: number) => void;
  onQuit: () => void;
  onNextRound: () => void;
  onAskRestart: () => void;
  onCancelRestart: () => void;
  onRestart: () => void;
};

export function Game({
  state,
  announcement,
  cpuToMove,
  onPlay,
  onQuit,
  onNextRound,
  onAskRestart,
  onCancelRestart,
  onRestart,
}: Props) {
  const turn = turnOf(state);
  const result = roundResult(state.board);

  return (
    <div className="game">
      <header className="game__header">
        <img className="game__logo" src={logo} alt="" width="72" height="32" />
        <p className="turn">
          <span className={`turn__mark turn__mark--${turn}`} aria-hidden="true" />
          <span className="visually-hidden">{turn.toUpperCase()}</span> turn
        </p>
        <button
          type="button"
          className="restart-button"
          aria-label="Restart game"
          aria-haspopup="dialog"
          onClick={onAskRestart}
        >
          <img src={restartIcon} alt="" width="20" height="20" />
        </button>
      </header>

      <Board
        board={state.board}
        turn={turn}
        winningLine={result?.kind === 'win' ? result.line : []}
        locked={cpuToMove}
        onPlay={onPlay}
      />

      <Scoreboard scores={state.scores} mode={state.mode} player1Mark={state.player1Mark} />

      {/* Always in the DOM so screen readers pick up each change. */}
      <p className="visually-hidden" role="status">
        {announcement}
      </p>

      <ResultModal
        result={result}
        mode={state.mode}
        player1Mark={state.player1Mark}
        onQuit={onQuit}
        onNextRound={onNextRound}
      />
      <RestartModal
        open={state.confirmingRestart}
        onCancel={onCancelRestart}
        onRestart={onRestart}
      />
    </div>
  );
}
