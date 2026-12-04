# Tic Tac Toe

A browser-based Tic Tac Toe game built as part of **The Odin Project: JavaScript Course**. The project focuses on clean software architecture, minimizing global scope using Factory Functions and the Module Pattern (IIFE), and separating core game logic from DOM manipulation.

## Features

* **Two Game Modes:** Play locally against a friend (2-Player) or toggle **Play vs. Computer** to face an AI opponent.
* **Tactical CPU Opponent:** Prioritizes winning moves, blocks player threats, claims the center square, and adds a natural `400ms` thinking delay.
* **Responsive UI:** Styled with a light palette (mint greens, cream whites, and gold trim) using fluid CSS (`min()`, `clamp()`, and `aspect-ratio`) to fit any screen size.
* **Win-Streak Easter Egg:** Achieving 3 consecutive wins unlocks a full-board background takeover with a 70/30 RNG roll between two celebration GIFs.

## Architecture & What I Learned

Instead of relying on global variables, the codebase is split into four single-responsibility components:

1. **`Gameboard` (IIFE Module):** Encapsulates the private 9-element board array and exposes `getBoard()`, `placeMark()`, and `reset()`.
2. **`createPlayer` (Factory Function):** Generates player objects containing a `name` and `marker` (`"X"` or `"O"`).
3. **`GameController` (IIFE Module):** Manages turn flow, validates moves, checks the 8 winning index combinations and ties, tracks consecutive win streaks, and executes CPU move logic—completely decoupled from the DOM.
4. **`DisplayController` (IIFE Module):** Renders the 3x3 grid dynamically from the board state, handles click and mode-toggle events, and manages the streak Easter egg visuals.


## Acknowledgments

* Built for [The Odin Project - Project: Tic Tac Toe](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe).