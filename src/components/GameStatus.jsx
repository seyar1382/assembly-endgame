import clsx from "clsx";
import { languages } from "../../languages";
import { getFarewellText } from "../../utils";
import Confetti from "react-confetti";

function GameStatus({
  isGameLost,
  isGameOver,
  isGameWon,
  isLastGuessIncorrect,
  wrongGuessCount,
}) {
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
  return (
    <section aria-live="polite" role="status" className={gameStatusClass}>
      {gameStatus()}
    </section>
  );
}

export default GameStatus;
