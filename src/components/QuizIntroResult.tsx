import { useEffect } from "react";
import { ArrowLeft, Play, RotateCcw, Home } from "lucide-react";

interface HeadProps { title: string; gradientClass: string; onBack: () => void }

const QuizHead = ({ title, gradientClass, onBack }: HeadProps) => (
  <header className="quiz-head">
    <button type="button" className="quiz-back" onClick={onBack} aria-label="Retour à l'accueil">
      <ArrowLeft className="h-4 w-4" />
    </button>
    <h1 className={`quiz-title bg-${gradientClass} bg-clip-text text-transparent`}>{title}</h1>
  </header>
);

// Entrée déclenche l'action principale de l'écran
const useEnter = (action: () => void) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || (e.target as HTMLElement)?.tagName === "BUTTON") return;
      e.preventDefault();
      action();
    };
    const t = window.setTimeout(() => window.addEventListener("keydown", onKey), 150);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [action]);
};

interface StartProps extends HeadProps { symbol: string; description: string; onStart: () => void }

/** Écran de départ commun à tous les modules */
export const QuizStart = ({ title, gradientClass, onBack, symbol, description, onStart }: StartProps) => {
  useEnter(onStart);
  return (
    <div className="quiz">
      <QuizHead title={title} gradientClass={gradientClass} onBack={onBack} />
      <section className="quiz-panel">
        <div className={`quiz-symbol bg-${gradientClass}`} aria-hidden="true">{symbol}</div>
        <h2>Prêt à commencer ?</h2>
        <p>{description}</p>
      </section>
      <button type="button" className="quiz-next" onClick={onStart}>
        <Play className="h-5 w-5" /> Commencer
      </button>
    </div>
  );
};

interface ResultProps extends HeadProps { correct: number; total: number; onRestart: () => void }

const messageFor = (pct: number) =>
  pct === 100 ? "Sans faute, bravo ! 🎉"
  : pct >= 80 ? "Excellent travail !"
  : pct >= 50 ? "Bien joué !"
  : "Continue à t'entraîner !";

/** Écran de fin commun à tous les modules */
export const QuizResult = ({ title, gradientClass, onBack, correct, total, onRestart }: ResultProps) => {
  useEnter(onRestart);
  const wrong = total - correct;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="quiz">
      <QuizHead title={title} gradientClass={gradientClass} onBack={onBack} />
      <section className="quiz-panel">
        <img className="quiz-avatar" src="/avatar.webp" alt="L'avatar du professeur" width={300} height={376} />
        <h2>{messageFor(pct)}</h2>
        <div className="quiz-final"><b>{correct}</b><span>/{total}</span></div>
        <div className="quiz-stats">
          <div className="ok"><b>{correct}</b>bonne{correct > 1 ? "s" : ""} réponse{correct > 1 ? "s" : ""}</div>
          <div className="ko"><b>{wrong}</b>erreur{wrong > 1 ? "s" : ""}</div>
          <div><b>{pct} %</b>de réussite</div>
        </div>
      </section>
      <button type="button" className="quiz-next" onClick={onRestart}>
        <RotateCcw className="h-5 w-5" /> Recommencer
      </button>
      <button type="button" className="quiz-ghost" onClick={onBack}>
        <Home className="h-5 w-5" /> Retour au menu
      </button>
    </div>
  );
};
