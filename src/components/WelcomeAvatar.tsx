import { useEffect, useRef, useState } from "react";

const MESSAGE = "Bienvenue dans cet entraînement au calcul avec des relatifs !";

/**
 * Avatar du professeur qui souhaite la bienvenue sur la page d'accueil
 * (même animation que l'appli « Calcul littéral » : l'avatar flotte, puis « parle »
 * pendant que la bulle s'écrit lettre par lettre).
 */
export const WelcomeAvatar = () => {
  const [text, setText] = useState("");
  const [bubbleOn, setBubbleOn] = useState(false);
  const [talking, setTalking] = useState(false);
  const timer = useRef<number>();

  useEffect(() => {
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const start = window.setTimeout(() => {
      setBubbleOn(true);
      if (still) {
        setText(MESSAGE);
        return;
      }
      let i = 0;
      setTalking(true);
      timer.current = window.setInterval(() => {
        i += 1;
        setText(MESSAGE.slice(0, i));
        if (i >= MESSAGE.length) {
          window.clearInterval(timer.current);
          setTalking(false);
        }
      }, 45);
    }, 350);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer.current);
    };
  }, []);

  return (
    <div className="greet">
      <img
        className={`greet-avatar ${talking ? "is-talking" : ""}`}
        src="/avatar.webp"
        alt="L'avatar du professeur"
        width={300}
        height={376}
      />
      <p className={`greet-bubble ${bubbleOn ? "is-on" : ""}`} aria-live="polite">
        {text}
        <span className="sr-only">{text ? "" : MESSAGE}</span>
      </p>
    </div>
  );
};
