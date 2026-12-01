import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { useFinalExamGame, Operation } from "@/hooks/useFinalExamGame";
import { QuizScreen } from "@/components/QuizScreen";
import { QuizStart, QuizResult } from "@/components/QuizIntroResult";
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
      <div className="min-h-screen bg-background">
        <QuizStart
          title="Examen final"
          gradientClass="gradient-exam"
          onBack={() => navigate('/')}
          symbol="🎓"
          description="Tu vas résoudre 20 questions mélangées : additions, soustractions, multiplications et divisions de nombres relatifs. Bonne chance !"
          onStart={handleStartGame}
        />
      </div>
    );
  }

  if (gameState.isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <QuizResult
          title="Examen final"
          gradientClass="gradient-exam"
          onBack={() => navigate('/')}
          correct={gameState.totalCorrect}
          total={gameState.totalCorrect + gameState.totalWrong}
          onRestart={handleResetGame}
        />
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
