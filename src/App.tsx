import { useReducer, useState } from 'react';
import { Game } from './components/Game';
import { NewGameMenu } from './components/NewGameMenu';
import { initialState, reducer, turnOf } from './game/state';

export function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [announcement, setAnnouncement] = useState('');
  const turn = turnOf(state);

  function play(index: number) {
    if (state.board[index] !== null) return;
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    setAnnouncement(
      `${turn.toUpperCase()} placed at row ${row}, column ${column}. ${turn === 'x' ? 'O' : 'X'}'s turn.`,
    );
    dispatch({ type: 'play', index });
  }

  return (
    <main className="app">
      <h1 className="visually-hidden">Tic Tac Toe</h1>
      {state.screen === 'menu' ? (
        <NewGameMenu
          player1Mark={state.player1Mark}
          onPickMark={(mark) => dispatch({ type: 'pickMark', mark })}
          onStart={(mode) => dispatch({ type: 'startGame', mode })}
        />
      ) : (
        <Game board={state.board} turn={turn} announcement={announcement} onPlay={play} />
      )}
    </main>
  );
}
