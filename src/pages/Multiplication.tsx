import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useMultiplicationGame } from "@/hooks/useMultiplicationGame";
import { QuizScreen } from "@/components/QuizScreen";
import { QuizStart, QuizResult } from "@/components/QuizIntroResult";
import { TeacherAvatar } from "@/components/TeacherAvatar";

const Multiplication = () => {
  const navigate = useNavigate();
  const { gameState, startGame, submitAnswer, nextQuestion, resetGame } = useMultiplicationGame();
  const [inputValue, setInputValue] = useState('');
  const [showAvatar, setShowAvatar] = useState(false);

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
          title="Multiplication"
          gradientClass="gradient-multiplication"
          onBack={() => navigate('/')}
          symbol="×"
          description="Tu vas résoudre 10 questions de multiplication. Le niveau s'adaptera à tes réponses !"
          onStart={handleStartGame}
        />
      </div>
    );
  }

  if (gameState.isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <QuizResult
          title="Multiplication"
          gradientClass="gradient-multiplication"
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
        title="Multiplication"
        gradientClass="gradient-multiplication"
        onBack={() => navigate('/')}
        questionNumber={gameState.questionNumber}
        total={10}
        score={gameState.totalCorrect}
        tag={`Type ${gameState.currentType}`}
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

export default Multiplication;