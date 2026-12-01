import { useNavigate } from "react-router-dom";
import { WelcomeAvatar } from "@/components/WelcomeAvatar";

// Les exercices proposés sur la page d'accueil
const exercises = [
  { title: "Addition", detail: "additionner des relatifs", symbol: "+", path: "/addition" },
  { title: "Soustraction", detail: "soustraire des relatifs", symbol: "−", path: "/subtraction" },
  { title: "Mélange + et −", detail: "additions et soustractions", symbol: "±", path: "/mixed-add-sub" },
  { title: "Multiplication", detail: "la règle des signes", symbol: "×", path: "/multiplication" },
  { title: "Division", detail: "quotients de relatifs", symbol: "÷", path: "/division" },
  { title: "Mélange × et ÷", detail: "5 multiplications, 5 divisions", symbol: "×÷", path: "/mixed-mul-div" },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <main className="home">
        <div className="home-eyebrow">NOMBRES RELATIFS · 4E</div>
        <h1 className="home-title">
          Entraînement<br />
          <span>nombres relatifs.</span>
        </h1>

        <WelcomeAvatar />

        <p className="home-lead">
          7 exercices de 10 questions (20 pour l'examen final) : additions, soustractions, multiplications et
          divisions. Les questions changent à chaque entraînement et la note s'affiche à la fin.
        </p>

        <div>
          <div className="home-label" id="ex-label">EXERCICE</div>
          <div className="home-grid" role="list" aria-labelledby="ex-label">
            {exercises.map((ex) => (
              <button key={ex.path} type="button" role="listitem" className="home-card" onClick={() => navigate(ex.path)}>
                <span className="home-card-symbol" aria-hidden="true">{ex.symbol}</span>
                <span className="home-card-text">
                  <b>{ex.title}</b>
                  <small>{ex.detail}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="home-exam" onClick={() => navigate("/final-exam")}>
          🎓 Examen final <small>20 questions, tout mélangé</small>
        </button>

        <p className="home-note">
          Réponds avec le pavé de saisie. Sur ordinateur, le clavier marche aussi (chiffres, « - », virgule, Entrée pour valider).
        </p>
      </main>
    </div>
  );
};

export default Index;
