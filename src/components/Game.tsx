import logo from '../../assets/logo.svg';
import { roundResult } from '../game/rules';
import { type GameState, turnOf } from '../game/state';
import { Board } from './Board';
import { ResultModal } from './ResultModal';
import { Scoreboard } from './Scoreboard';

type Props = {
  state: GameState;
  announcement: string;
  onPlay: (index: number) => void;
  onQuit: () => void;
  onNextRound: () => void;
};

export function Game({ state, announcement, onPlay, onQuit, onNextRound }: Props) {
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
      </header>

      <Board
        board={state.board}
        turn={turn}
        winningLine={result?.kind === 'win' ? result.line : []}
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
    </div>
  );
}
