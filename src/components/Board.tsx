import type { Board as BoardCells, Mark } from '../game/rules';

type Props = {
  board: BoardCells;
  turn: Mark;
  /** Cells of the winning line, highlighted in the winner's colour. */
  winningLine: readonly number[];
  locked: boolean;
  onPlay: (index: number) => void;
};

function cellLabel(index: number, cell: Mark | null): string {
  const position = `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}`;
  return `${position}, ${cell ? cell.toUpperCase() : 'empty'}`;
}

export function Board({ board, turn, winningLine, locked, onPlay }: Props) {
  return (
    // data-turn drives the hover preview (outline of the current mark) in CSS.
    // The named group tells screen readers they've entered the board when focus moves into it.
    <div
      className="board"
      role="group"
      aria-label="Board"
      data-turn={turn}
      data-locked={locked || undefined}
    >
      {board.map((cell, index) => (
        <button
          key={index}
          type="button"
          className={`cell${cell ? ` cell--${cell}` : ' cell--empty'}${
            winningLine.includes(index) ? ' cell--win' : ''
          }`}
          aria-label={cellLabel(index, cell)}
          // Filled cells stay focusable so the whole board can be read; the reducer ignores them.
          aria-disabled={cell !== null || locked}
          // Where focus lands when a new game opens (see App).
          data-screen-focus={index === 0 || undefined}
          onClick={() => onPlay(index)}
        />
      ))}
    </div>
  );
}
