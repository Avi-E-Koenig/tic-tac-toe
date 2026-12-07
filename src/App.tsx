import { useEffect, useReducer, useRef } from 'react';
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
  const mainRef = useRef<HTMLElement>(null);
  const shownScreen = useRef(state.screen);

  useEffect(() => {
    saveState(window.localStorage, state);
  }, [state]);

  useEffect(() => {
    if (!cpuToMove) return;
    const timer = setTimeout(() => dispatch({ type: 'cpuPlay' }), CPU_DELAY_MS);
    return () => clearTimeout(timer);
  }, [cpuToMove, state.board]);

  // Start and Quit swap the whole screen, removing the focused button. Move focus to the new
  // screen's [data-screen-focus] control so keyboard and screen reader users keep their place.
  // Skipped on first load (a resumed game shouldn't grab focus).
  useEffect(() => {
    if (shownScreen.current === state.screen) return;
    shownScreen.current = state.screen;
    mainRef.current?.querySelector<HTMLElement>('[data-screen-focus]')?.focus();
  }, [state.screen]);

  return (
    <main className="app" ref={mainRef}>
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
