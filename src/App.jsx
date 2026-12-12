import { useState } from "react";
import { languages } from "../languages";

function App() {
  const [currentWord, setCurrentWord] = useState("react");

  const letterElements = currentWord.split("").map((letter, index) => (
    <span
      className="py-2.5 px-5 mt-7 border-b-sky-100 border-b bg-slate-800"
      key={index}
    >
      {letter.toUpperCase()}
    </span>
  ));

  const languagesSpan = languages.map((obj) => {
    const styles = {
      backgroundColor: obj.backgroundColor,
      color: obj.color,
    };

    return (
      <span className="p-1 rounded-sm" style={styles} key={obj.name}>
        {obj.name}
      </span>
    );
  });

  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  const keyboardButtons = alphabet.split("").map((letter) => {
    return (
      <button className="bg-slate-700 h-10 w-10 rounded-sm" key={letter}>
        {letter.toUpperCase()}
      </button>
    );
  });

  return (
    <main className="bg-slate-900 p-10 text-center flex items-center justify-around flex-col rounded-md min-w-130">
      <header>
        <h1 className="text-3xl text-slate-50">Assembly Endgame</h1>
        <p className="text-slate-400 max-w-100">
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <section className="bg-emerald-600 flex flex-col p-2.5 px-30 rounded-md mt-5">
        <h2 className="text-[20px] text-slate-100">You win!</h2>
        <p>Well done! 🎉</p>
      </section>
      <section className="flex flex-wrap gap-1.5 justify-center items-center mt-5 max-w-130">
        {languagesSpan}
      </section>
      <section className="flex gap-0.5">{letterElements}</section>
      <section className="flex mt-10 gap-1.5 flex-wrap justify-center items-center max-w-130">
        {keyboardButtons}
      </section>
      <button className="py-2.5 px-10 rounded-md mt-10 bg-cyan-600">
        New Game
      </button>
    </main>
  );
}

export default App;
