import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Play, RotateCcw, CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { useFinalExamGame, Operation } from "@/hooks/useFinalExamGame";
import { QuizScreen } from "@/components/QuizScreen";
import { TeacherAvatar } from "@/components/TeacherAvatar";

const operationLabels: Record<Operation, string> = {
  addition: 'Addition',
  soustraction: 'Soustraction',
  multiplication: 'Multiplication',
  division: 'Division'
};

const FinalExam = () => {
  const navigate = useNavigate();
  const { gameState, startGame, submitAnswer, nextQuestion, resetGame } = useFinalExamGame();
  const [inputValue, setInputValue] = useState('');
  const [showAvatar, setShowAvatar] = useState(false);

  const isPerfectScore = gameState.isComplete && gameState.totalCorrect === 20;

  // Explosion de confettis si 20/20
  useEffect(() => {
    if (isPerfectScore) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
      });

      frame();
    }
  }, [isPerfectScore]);

  const handleSubmit = () => {
    if (inputValue.trim() !== '') {
      submitAnswer(inputValue.trim());
      setShowAvatar(true);
    }
  };

  const handleNextQuestion = () => {
    setInputValue('');
    nextQuestion();
  };

  const handleStartGame = () => {
    setInputValue('');
    startGame();
  };

  const handleResetGame = () => {
    setInputValue('');
    resetGame();
  };

  if (!gameState.currentQuestion && !gameState.isComplete) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/')}
              className="shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold bg-gradient-exam bg-clip-text text-transparent">
              Examen final
            </h1>
          </div>

          <Card className="p-8 text-center">
            <div className="w-24 h-24 bg-gradient-exam rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">🎓</span>
            </div>
            <h2 className="text-2xl font-semibold mb-4">Prêt à commencer ?</h2>
            <p className="text-muted-foreground mb-6">
              Tu vas résoudre 20 questions mélangées : additions, soustractions, multiplications et divisions de nombres relatifs. Bonne chance !
            </p>
            <Button onClick={handleStartGame} size="lg" className="gap-2">
              <Play className="h-5 w-5" />
              Commencer
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  if (gameState.isComplete) {
    const score = Math.round((gameState.totalCorrect / (gameState.totalCorrect + gameState.totalWrong)) * 100);

    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/')}
              className="shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold bg-gradient-exam bg-clip-text text-transparent">
              Examen final
            </h1>
          </div>

          <Card className="p-8 text-center">
            <div className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-green-400 shadow-lg shadow-green-400/50">
              <img
                src="/lovable-uploads/d132febc-5880-4c93-89b9-fafda5ade82c.png"
                alt="Professeur"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              {isPerfectScore ? 'Sans faute, bravo ! 🎉' : 'Félicitations !'}
            </h2>
            <p className="text-xl mb-6">Tu as terminé tes 20 questions</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-lg border border-green-400/25 bg-green-500/10">
                <div className="text-2xl font-bold text-green-300">{gameState.totalCorrect}</div>
                <div className="text-sm text-green-200/80">Bonnes réponses</div>
              </div>
              <div className="p-4 rounded-lg border border-red-400/25 bg-red-500/10">
                <div className="text-2xl font-bold text-red-300">{gameState.totalWrong}</div>
                <div className="text-sm text-red-200/80">Erreurs</div>
              </div>
              <div className="p-4 rounded-lg border border-blue-400/25 bg-blue-500/10">
                <div className="text-2xl font-bold text-blue-300">{score}%</div>
                <div className="text-sm text-blue-200/80">Score</div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={handleResetGame} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Recommencer
              </Button>
              <Button onClick={() => navigate('/')} className="gap-2">
                Retour au menu
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <QuizScreen
        title="Examen final"
        gradientClass="gradient-exam"
        onBack={() => navigate('/')}
        questionNumber={gameState.questionNumber}
        total={20}
        score={gameState.totalCorrect}
        tag={operationLabels[gameState.currentQuestion.operation]}
        expression={gameState.currentQuestion?.expression ?? ''}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSubmit={handleSubmit}
        showResult={gameState.showResult}
        isCorrect={gameState.isCorrect}
        userAnswer={gameState.userAnswer}
        correctAnswer={gameState.currentQuestion?.answer}
        onNext={handleNextQuestion}
      />

      {/* Avatar du professeur */}
      <TeacherAvatar
        isVisible={showAvatar && gameState.showResult}
        isCorrect={gameState.isCorrect}
        onAnimationComplete={() => setShowAvatar(false)}
      />
    </div>
  );
};

export default FinalExam;
