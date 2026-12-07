# Frontend Mentor - Tic Tac Toe solution

This is a solution to the [Tic Tac Toe challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tic-tac-toe-game-Re7ZF_E2v). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [How the code is organised](#how-the-code-is-organised)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [Accessibility trade-offs](#accessibility-trade-offs)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Accessibility checks](#accessibility-checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A Tic Tac Toe game for one player against an unbeatable CPU or for two players on one device, with a running score, a restart confirmation, and the game saved across refreshes. Built as the last project of Frontend Mentor's Introduction to web accessibility path and reviewed against WCAG 2.2 AA; it is fully playable with a keyboard and announces every move to screen readers.

### The challenge

Users should be able to:

- View the optimal layout for the game depending on their device's screen size
- See hover states for all interactive elements on the page
- Play the game either solo vs the computer or multiplayer against another person
- **Bonus 1**: Save the game state in the browser so that it's preserved if the player refreshes their browser
- **Bonus 2**: Instead of having the computer randomly make its moves, make it clever so it's proactive in blocking your moves and trying to win

### Screenshot

![The game at 1440px against the CPU: the header with the logo, an "X turn" indicator and the restart button; a 3x3 board with X and O marks and an outlined X previewing the move under the pointer; and the X (You), Ties and O (CPU) scores](./screenshots/desktop-game.jpg)

![The end of a two-player round at 1440px: the winning top row is highlighted in teal behind a dimmed board, and a full-width band reads "Player 2 wins!" (player 1 picked O), "X takes the round", with Quit and Next round buttons](./screenshots/desktop-result.jpg)

<img src="./screenshots/mobile-menu.jpg" alt="The new game menu on a 375px phone: the logo, a card asking to pick player 1's mark with O selected, the reminder that X goes first, and the New game (vs CPU) and New game (vs player) buttons." width="375">

### Links

- Solution URL: [Tic Tac Toe on Frontend Mentor](https://www.frontendmentor.io/solutions/tic-tac-toe-minimax-cpu-saved-game-react-typescript-sass-YP9T-t60X1)
- Repository URL: [github.com/Avi-E-Koenig/tic-tac-toe](https://github.com/Avi-E-Koenig/tic-tac-toe)
- Live Site URL: [avi-e-koenig.github.io/tic-tac-toe](https://avi-e-koenig.github.io/tic-tac-toe/)

## My process

Colours, type, spacing, corner radii and the "raised" bottom edges come from the Figma file. The build was compared with the Figma frames at 375px and 1440px for the menu, the game, the result and the restart dialogs.

### Built with

- React 19 and TypeScript (strict), bundled with Vite
- Sass modules: design tokens, text presets and a `raised` mixin for the darker bottom edge
- Native `<dialog>` with `showModal()` for the result and restart dialogs
- Vitest for the game logic (41 tests), run in the deploy workflow before every build
- Outfit, self-hosted from `@fontsource/outfit` (weights 500 and 700)
- GitHub Actions to test, type-check, build and deploy to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev       # Vite dev server
npm test          # Vitest
npm run build     # tsc type-check (tsconfig.json), then vite build into dist/
```

TypeScript is configured in [`tsconfig.json`](./tsconfig.json) at the repository root; `npm run build` runs `tsc -p tsconfig.json` before bundling, so a type error fails the build and the deploy.

### How the code is organised

- [`src/game/`](./src/game/) holds all the rules as pure TypeScript with no React: [`rules.ts`](./src/game/rules.ts) (board, turns, win and tie), [`state.ts`](./src/game/state.ts) (the app as one reducer), [`cpu.ts`](./src/game/cpu.ts) (minimax), [`announce.ts`](./src/game/announce.ts) (screen reader text) and [`storage.ts`](./src/game/storage.ts) (save and resume). Each has its own test file.
- [`src/components/`](./src/components/) only renders state and dispatches actions. [`App.tsx`](./src/App.tsx) runs the reducer, saves it, and schedules the CPU's move.

### Decisions the design left open

- **The menu is the first screen.** The brief allows the solo board instead, which would match the comparison screenshot; starting a game you never set up felt wrong.
- **The CPU can't be beaten.** It searches the whole game tree (minimax) and prefers the centre, then corners, then edges among equally good moves. A test plays out every possible reply, with the CPU on either mark, and checks it never loses.
- **The CPU waits 600 ms** so its move shows as a separate step. Meanwhile the board ignores clicks, drops the hover preview, and marks its cells `aria-disabled`. It doesn't move while the restart dialog is open.
- **"Yes, restart" clears the board and keeps the scores** and the round's first player. Quit after a round goes back to the menu; a new game resets the scores.
- **The whole game is saved**: screen, marks, mode, board, round, scores and an open restart dialog. A saved game is checked field by field on load, so a corrupt or old save falls back to the defaults instead of breaking the page.
- **The result dialog can't be dismissed with Esc**, because the game can't go on without a choice; focus starts on Next round. Esc on the restart dialog means "No, cancel", and focus starts on Cancel, the safe answer.
- **Added: a focus ring** (light outline with a gap) on every control, and the outline preview of the current mark on keyboard focus as well as on hover.
- **Added: a hidden "Tic Tac Toe" `<h1>`** and a status line that announces moves, e.g. "CPU placed X at row 2, column 2. Your turn.", and the new score when a round ends.
- **Focus follows the screen.** Start moves focus to the first board cell and Quit to the selected mark in the menu, since both remove the button you pressed. Loading or resuming a game leaves focus alone.

### Accessibility trade-offs

- **An empty cell is only 1.17:1 against the page** (slate-800 on slate-900), below the 3:1 that WCAG 1.4.11 Non-text Contrast asks for the edge of a control. The cells are kept as designed: their position in the grid and their darker bottom edge show where they are, each is a button named by its row and column, and the focus ring is high contrast. All text in the design passes 1.4.3 (the lowest pair is 5.82:1).

### What tripped me up

**Native `<dialog>` focuses the first button, not the main one.** `showModal()` puts focus on Quit, so Enter after a win quit the game. React's `autoFocus` doesn't help, because it runs when the component mounts and the dialog opens later. The fix is a `data-autofocus` marker that the modal focuses right after `showModal()`.

**200% text overflowed a 320px screen.** With a 32px default font, the header's rem-sized turn pill and restart button and the "takes the round" title added up to 72px too wide. The page inset, the gaps and the boxes around fixed-size icons are px now, so only the text grows, and the dialog title and buttons wrap.

**"Is it the CPU's turn?" needs more than whose turn it is.** The CPU also mustn't move on the menu, after the round is over, or behind the "Restart game?" dialog, and a refresh mid-turn must still let it move. All of that is one tested function, `isCpuTurn`; the component only starts a timer when it turns true, and cancels it when the state changes first.

### What I learned

**One reducer made every rule testable without a browser.** Every state change is an action, so the brief's rules are plain unit tests:

```ts
it('next round clears the board, keeps scores, and hands the first turn to O', () => {
  const next = reducer(playAll([0, 3, 1, 4, 2]), { type: 'nextRound' });
  expect(next.board.every((cell) => cell === null)).toBe(true);
  expect(next.scores.x).toBe(1);
  expect(turnOf(next)).toBe('o');
});
```

**Deriving the announcement from state beats building it in click handlers.** Once the reducer records the last move, human and CPU moves are announced the same way, and the wording has its own tests.

**The starter's SVG icons work as CSS masks.** The X and O icons come in teal and amber; as `mask-image` they take any colour, which covers the menu toggle and the dark marks on a winning line without editing the assets.

### Accessibility checks

- Keyboard and mouse, scripted, in Chromium, Firefox and WebKit: picking a mark with the arrow keys, playing with Enter and Space, the result dialog (focus, Esc, Next round, Quit), the restart dialog (Esc returns focus to the restart button), a full game against the CPU, and resuming after a reload.
- Focus after every screen change and dialog, in all three engines.
- axe-core (WCAG 2.2 A/AA and best practices) on the menu, the game, a finished round and the restart dialog: no violations.
- A sweep from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text, on the menu and the game: no overflow.

### Continued development

- Test with a real screen reader (NVDA and VoiceOver), not only in scripted checks.
- Offer an easier CPU level: an unbeatable opponent is a good bonus but not much fun for long.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack (React, TypeScript and Sass), the menu as the first screen, the unbeatable CPU, saving the full game, and keeping scores on restart. Claude imported the Figma file, read the values from it, and drafted the components, styles, game logic, tests and this README.
- Scripted checks compared the build with the Figma frames, played the game by keyboard in three browser engines, ran axe-core in each state, and swept screen sizes, zoom and text size.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
