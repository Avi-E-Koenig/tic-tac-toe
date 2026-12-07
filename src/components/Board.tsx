import type { Board as BoardCells, Mark } from '../game/rules';

type Props = {
  board: BoardCells;
  turn: Mark;
  onPlay: (index: number) => void;
};

function cellLabel(index: number, cell: Mark | null): string {
  const position = `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}`;
  return `${position}, ${cell ? cell.toUpperCase() : 'empty'}`;
}

export function Board({ board, turn, onPlay }: Props) {
  return (
    // data-turn drives the hover preview (outline of the current mark) in CSS.
    <div className="board" data-turn={turn}>
      {board.map((cell, index) => (
        <button
          key={index}
          type="button"
          className={`cell${cell ? ` cell--${cell}` : ' cell--empty'}`}
          aria-label={cellLabel(index, cell)}
          // Filled cells stay focusable so the whole board can be read; the reducer ignores them.
          aria-disabled={cell !== null}
          onClick={() => onPlay(index)}
        />
      ))}
    </div>
  );
}
