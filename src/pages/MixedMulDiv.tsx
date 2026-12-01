import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useMixedMulDivGame } from "@/hooks/useMixedMulDivGame";
import { QuizScreen } from "@/components/QuizScreen";
import { QuizStart, QuizResult } from "@/components/QuizIntroResult";
import { TeacherAvatar } from "@/components/TeacherAvatar";

const MixedMulDiv = () => {
  const navigate = useNavigate();
  const { gameState, startGame, submitAnswer, nextQuestion, resetGame } = useMixedMulDivGame();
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
          title="Mélange × et ÷"
          gradientClass="gradient-mixed"
          onBack={() => navigate('/')}
          symbol="×÷"
          description="Tu vas résoudre 10 questions mélangées : 5 multiplications et 5 divisions !"
          onStart={handleStartGame}
        />
      </div>
    );
  }

  if (gameState.isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <QuizResult
          title="Mélange × et ÷"
          gradientClass="gradient-mixed"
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
        title="Mélange × et ÷"
        gradientClass="gradient-mixed"
        onBack={() => navigate('/')}
        questionNumber={gameState.questionNumber}
        total={10}
        score={gameState.totalCorrect}
        tag={gameState.currentQuestion?.type === 'multiplication' ? 'Multiplication' : 'Division'}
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

export default MixedMulDiv;