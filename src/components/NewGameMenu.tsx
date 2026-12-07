import logo from '../../assets/logo.svg';
import type { Mark } from '../game/rules';
import type { Mode } from '../game/state';

type Props = {
  player1Mark: Mark;
  onPickMark: (mark: Mark) => void;
  onStart: (mode: Mode) => void;
};

const MARKS: readonly Mark[] = ['x', 'o'];

export function NewGameMenu({ player1Mark, onPickMark, onStart }: Props) {
  return (
    <div className="menu">
      <img className="menu__logo" src={logo} alt="" width="72" height="32" />

      {/* Native radios: one Tab stop, arrow keys switch the mark. */}
      <fieldset className="menu__picker">
        <legend className="menu__title">Pick player 1’s mark</legend>
        <div className="mark-toggle">
          {MARKS.map((mark) => (
            <label key={mark} className={`mark-toggle__option mark-toggle__option--${mark}`}>
              <input
                className="visually-hidden"
                type="radio"
                name="player1Mark"
                value={mark}
                checked={player1Mark === mark}
                data-screen-focus={player1Mark === mark || undefined}
                onChange={() => onPickMark(mark)}
              />
              <span className="mark-toggle__icon" aria-hidden="true" />
              <span className="visually-hidden">{mark.toUpperCase()}</span>
            </label>
          ))}
        </div>
        <p className="menu__hint">Remember : X goes first</p>
      </fieldset>

      <div className="menu__modes">
        <button
          type="button"
          className="button button--amber button--large"
          onClick={() => onStart('cpu')}
        >
          New game (vs CPU)
        </button>
        <button
          type="button"
          className="button button--teal button--large"
          onClick={() => onStart('player')}
        >
          New game (vs player)
        </button>
      </div>
    </div>
  );
}
