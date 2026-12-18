import { languages } from "../../languages";
import clsx from "clsx";

function Languages({ wrongGuessCount }) {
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
  return (
    <section className="flex flex-wrap gap-1.5 justify-center items-center mt-5 max-w-130">
      {languagesSpan}
    </section>
  );
}

export default Languages;
