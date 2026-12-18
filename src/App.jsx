import { useState } from "react";
import { languages } from "../languages";
import clsx from "clsx";
import { randomWord } from "../utils";
import Header from "./components/Header";
import Languages from "./components/Languages";
import ScreenReaders from "./components/ScreenReaders";
import GameStatus from "./components/GameStatus";

function App() {
  const [currentWord, setCurrentWord] = useState(() => randomWord());
  const [guessedLetters, setGuessedLetters] = useState([]);

  function storeGuessedLetters(letter) {
    setGuessedLetters((prev) =>
      prev.includes(letter) ? prev : [...prev, letter],
    );
  }

  // derived values
  const numGuessesLeft = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isGameLost = wrongGuessCount >= numGuessesLeft;

  const isGameOver = isGameLost || isGameWon;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];

  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter);
    const className = clsx(
      "h-12 w-12 flex items-center justify-center mt-7 border-b-sky-100 border-b bg-slate-800",
      isGameLost && !guessedLetters.includes(letter) && "text-rose-800",
    );
    return (
      <span className={className} key={index}>
        {shouldRevealLetter ? letter.toUpperCase() : "_"}
      </span>
    );
  });

  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  const keyboardButtons = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = clsx(
      "h-10 w-10 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
      isCorrect && "bg-emerald-600",
      isWrong && "bg-rose-800",
      !isGuessed && "bg-slate-700",
    );
    return (
      <button
        onClick={() => storeGuessedLetters(letter)}
        className={className}
        disabled={isGameOver}
        aria-disabled={guessedLetters.includes(letter)}
        aria-label={`Letter ${letter}`}
        key={letter}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  function resetGame() {
    setCurrentWord(randomWord());
    setGuessedLetters([]);
  }

  return (
    <main className="bg-slate-900 p-10 text-center flex items-center justify-around flex-col rounded-md min-w-130">
      <Header />
      {/* result section */}
      <GameStatus
        isGameLost={isGameLost}
        isGameOver={isGameOver}
        isGameWon={isGameWon}
        isLastGuessIncorrect={isLastGuessIncorrect}
        wrongGuessCount={wrongGuessCount}
      />
      {/* languages section */}
      <Languages wrongGuessCount={wrongGuessCount} />
      {/* current word letters section */}
      <section className="flex gap-0.5">{letterElements}</section>
      {/* visually hidden accessibility section */}
      <ScreenReaders
        currentWord={currentWord}
        guessedLetters={guessedLetters}
        lastGuessedLetter={lastGuessedLetter}
        numGuessesLeft={numGuessesLeft}
      />
      {/* keyboard section */}
      <section className="flex mt-10 gap-1.5 flex-wrap justify-center items-center max-w-130">
        {keyboardButtons}
      </section>
      {/* new game button */}
      {isGameOver && (
        <button
          onClick={resetGame}
          className="cursor-pointer py-2.5 px-10 rounded-md mt-10 bg-cyan-600"
        >
          New Game
        </button>
      )}
    </main>
  );
}

export default App;
