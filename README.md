# Assembly Endgame

Assembly Endgame is a programming-themed Hangman-style word guessing game built with React. Guess the hidden word before eight incorrect guesses eliminate the language stack and leave Assembly in control.

## Features

- Random word selection from a large word list
- Interactive on-screen alphabet keyboard
- Visual language elimination effects after incorrect guesses
- Random farewell messages for eliminated languages
- Win and loss states
- Confetti celebration after winning
- New game reset with a newly selected word
- Responsive, Tailwind CSS-based interface
- Screen-reader announcements for game results and the current word state

## How to Play

1. Start with a hidden word.
2. Select letters from the on-screen keyboard.
3. Correct letters are revealed in the word.
4. Incorrect letters turn the keyboard red and eliminate the next programming language.
5. Reveal every letter before eight incorrect guesses to win.
6. If all attempts are used, the word is revealed and the game ends.
7. Select **New Game** to play again.

## Tech Stack

- **React 19** - Component-based user interface and state management
- **Vite 8** - Fast development server and production build tooling
- **Tailwind CSS 4** - Utility-first styling and custom visual effects
- **clsx** - Conditional CSS class composition
- **react-confetti** - Win celebration effect
- **JavaScript ES Modules** - Application logic and reusable data
- **ESLint** - Code quality and React linting

## What I Learned

Building Assembly Endgame helped me practice:

- Creating and organizing React components
- Using `useState` to track the word and guessed letters
- Deriving game state from existing state instead of storing redundant values
- Disabling controls and preventing further guesses after the game ends
- Combining dynamic CSS classes with `clsx`
- Using `aria-live` and `role="status"` attributes for accessibility
- Building responsive layouts with Tailwind CSS
- Creating custom CSS effects with Tailwind's `@apply` and pseudo-elements

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/seyar1382/assembly-endgame.git
cd assembly-endgame
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
assembly-endgame/
├── src/
│   ├── App.jsx
│   ├── components/
│   │   ├── GameStatus.jsx
│   │   ├── Header.jsx
│   │   ├── Languages.jsx
│   │   └── ScreenReaders.jsx
│   ├── index.css
│   └── main.jsx
├── languages.js
├── words.js
├── utils.js
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Future Improvements

- Add difficulty levels
- Add a hint system
- Track wins and losses across sessions
- Add animations for keyboard and letter updates
- Improve mobile layout and keyboard support
- Add unit tests for game logic

## Author

Created by [seyar1382](https://github.com/seyar1382).
