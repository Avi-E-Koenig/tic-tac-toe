import { useReducer } from 'react';
import { NewGameMenu } from './components/NewGameMenu';
import { initialState, reducer } from './game/state';

export function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <main className="app">
      <h1 className="visually-hidden">Tic Tac Toe</h1>
      {state.screen === 'menu' && (
        <NewGameMenu
          player1Mark={state.player1Mark}
          onPickMark={(mark) => dispatch({ type: 'pickMark', mark })}
          onStart={(mode) => dispatch({ type: 'startGame', mode })}
        />
      )}
    </main>
  );
}
