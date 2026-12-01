import { useEffect } from "react";
import { ArrowLeft, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { NumericKeypad } from "@/components/NumericKeypad";

interface QuizScreenProps {
  title: string;
  gradientClass: string;
  onBack: () => void;
  questionNumber: number;
  total: number;
  score: number;
  tag: string;
  expression: string;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  showResult: boolean;
  isCorrect: boolean;
  userAnswer: string | null;
  correctAnswer: number | undefined;
  onNext: () => void;
}

const fr = (v: string | number | null | undefined) => String(v ?? "").replace(".", ",");

/**
 * Écran de question commun à tous les modules, pensé pour le téléphone :
 * en-tête sur une ligne, calcul, puis — au même endroit — le pavé de saisie
 * ou le résultat avec « Question suivante ». On n'a jamais besoin de faire défiler.
 */
export const QuizScreen = ({
  title, gradientClass, onBack, questionNumber, total, score, tag, expression,
  inputValue, onInputChange, onSubmit, showResult, isCorrect, userAnswer, correctAnswer, onNext,
}: QuizScreenProps) => {
  const isLast = questionNumber >= total;
  // Les questions « à trou » contiennent déjà le signe « = »
  const shown = expression.includes("...") ? expression : `${expression} = ?`;

  // Entrée passe à la question suivante une fois le résultat affiché
  useEffect(() => {
    if (!showResult) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") { e.preventDefault(); onNext(); }
    };
    // Laisse passer l'Entrée qui vient de valider la réponse
    const t = window.setTimeout(() => window.addEventListener("keydown", onKey), 150);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [showResult, onNext]);

  return (
    <div className="quiz">
      <header className="quiz-head">
        <button type="button" className="quiz-back" onClick={onBack} aria-label="Retour à l'accueil">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className={`quiz-title bg-${gradientClass} bg-clip-text text-transparent`}>{title}</h1>
        <span className="quiz-tag">{tag}</span>
        <span className="quiz-score" title="Bonnes réponses">{score}/{total}</span>
      </header>

      <div className="quiz-progress" aria-label={`Question ${questionNumber} sur ${total}`}>
        <span className="quiz-count">Question {questionNumber}/{total}</span>
        <div className="quiz-bar"><div style={{ width: `${((questionNumber - (showResult ? 0 : 1)) / total) * 100}%` }} /></div>
      </div>

      <div className="quiz-expr font-dyslexic">{shown}</div>

      {!showResult ? (
        <NumericKeypad value={inputValue} onChange={onInputChange} onSubmit={onSubmit} />
      ) : (
        <div className="quiz-result" aria-live="polite">
          <div className={`quiz-verdict ${isCorrect ? "ok" : "ko"}`}>
            <div className="quiz-verdict-title">
              {isCorrect ? <CheckCircle className="h-7 w-7" /> : <XCircle className="h-7 w-7" />}
              {isCorrect ? "Juste !" : "Faux !"}
            </div>
            <p>Ta réponse : <b className="font-dyslexic">{fr(userAnswer)}</b></p>
            {!isCorrect && <p>Bonne réponse : <b className="font-dyslexic good">{fr(correctAnswer)}</b></p>}
          </div>
          <button type="button" className="quiz-next" onClick={onNext}>
            {isLast ? "Voir les résultats" : "Question suivante"} <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
};
