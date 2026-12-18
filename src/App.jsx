import { useState } from "react";
import { languages } from "../languages";
import clsx from "clsx";
import Confetti from "react-confetti";
import { getFarewellText, randomWord } from "../utils";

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

  const languagesSpan = languages.map((obj, index) => {
    const styles = {
      backgroundColor: obj.backgroundColor,
      color: obj.color,
    };
    const isLanguageLost = index < wrongGuessCount;

    const className = clsx("p-1 rounded-sm relative", isLanguageLost && "lost");

    return (
      <span className={className} style={styles} key={obj.name}>
        {obj.name}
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

  const gameStatusClass = clsx(
    "flex flex-col justify-center py-2.5 px-10 h-20 w-100 rounded-md mt-5",
    isGameWon && "bg-emerald-600",
    isGameLost && "bg-rose-800",
    !isGameOver && isLastGuessIncorrect && "bg-slate-700",
  );

  function gameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>;
    }
    if (isGameWon) {
      return (
        <>
          <Confetti />
          <h2 className="text-[20px] text-slate-100">You win!</h2>
          <p className="text-[14px]">Well done! 🎉</p>
        </>
      );
    }
    if (isGameLost) {
      return (
        <>
          <h2 className="text-[20px] text-slate-100">Game Over!</h2>
          <p className="text-[14px]">
            You Lose! Better start learning Assembly 😭
          </p>
        </>
      );
    }
  }

  function resetGame() {
    setCurrentWord(randomWord());
    setGuessedLetters([]);
  }

  return (
    <main className="bg-slate-900 p-10 text-center flex items-center justify-around flex-col rounded-md min-w-130">
      <header>
        <h1 className="text-3xl text-slate-50">Assembly Endgame</h1>
        <p className="text-slate-400 max-w-100">
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      {/* result section */}
      <section aria-live="polite" role="status" className={gameStatusClass}>
        {gameStatus()}
      </section>
      {/* languages section */}
      <section className="flex flex-wrap gap-1.5 justify-center items-center mt-5 max-w-130">
        {languagesSpan}
      </section>
      {/* current word letters section */}
      <section className="flex gap-0.5">{letterElements}</section>
      {/* visually hidden accessibility section */}
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(lastGuessedLetter)
            ? `Correct! The letter ${lastGuessedLetter} is in the word.`
            : `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
          You have {numGuessesLeft} attempts left.
        </p>
        <p>
          Current word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? letter + "." : "blank.",
            )
            .join(" ")}
        </p>
      </section>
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
