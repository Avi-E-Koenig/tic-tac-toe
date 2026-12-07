import { useReducer } from 'react';
import { Game } from './components/Game';
import { NewGameMenu } from './components/NewGameMenu';
import { announcement } from './game/announce';
import { initialState, reducer } from './game/state';

export function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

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
        <Game
          state={state}
          announcement={announcement(state)}
          onPlay={(index) => dispatch({ type: 'play', index })}
          onQuit={() => dispatch({ type: 'quit' })}
          onNextRound={() => dispatch({ type: 'nextRound' })}
          onAskRestart={() => dispatch({ type: 'askRestart' })}
          onCancelRestart={() => dispatch({ type: 'cancelRestart' })}
          onRestart={() => dispatch({ type: 'restart' })}
        />
      )}
    </main>
  );
}
