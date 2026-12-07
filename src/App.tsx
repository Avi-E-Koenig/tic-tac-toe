import { useEffect, useReducer } from 'react';
import { Game } from './components/Game';
import { NewGameMenu } from './components/NewGameMenu';
import { announcement } from './game/announce';
import { isCpuTurn, reducer } from './game/state';
import { loadState, saveState } from './game/storage';

/** Pause before the CPU moves, so its move is visible as a separate step. */
const CPU_DELAY_MS = 600;

export function App() {
  // Lazy initialiser: read the saved game once, on first render.
  const [state, dispatch] = useReducer(reducer, window.localStorage, loadState);
  const cpuToMove = isCpuTurn(state);

  useEffect(() => {
    saveState(window.localStorage, state);
  }, [state]);

  useEffect(() => {
    if (!cpuToMove) return;
    const timer = setTimeout(() => dispatch({ type: 'cpuPlay' }), CPU_DELAY_MS);
    return () => clearTimeout(timer);
  }, [cpuToMove, state.board]);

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
          cpuToMove={cpuToMove}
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
