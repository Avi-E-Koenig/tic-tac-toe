import logo from '../../assets/logo.svg';
import type { Board as BoardCells, Mark } from '../game/rules';
import { Board } from './Board';

type Props = {
  board: BoardCells;
  turn: Mark;
  announcement: string;
  onPlay: (index: number) => void;
};

export function Game({ board, turn, announcement, onPlay }: Props) {
  return (
    <div className="game">
      <header className="game__header">
        <img className="game__logo" src={logo} alt="" width="72" height="32" />
        <p className="turn">
          <span className={`turn__mark turn__mark--${turn}`} aria-hidden="true" />
          <span className="visually-hidden">{turn.toUpperCase()}</span> turn
        </p>
      </header>

      <Board board={board} turn={turn} onPlay={onPlay} />

      {/* Always in the DOM so screen readers pick up each change. */}
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </div>
  );
}
