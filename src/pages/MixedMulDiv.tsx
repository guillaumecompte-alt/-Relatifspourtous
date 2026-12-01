import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Play, RotateCcw, CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useMixedMulDivGame } from "@/hooks/useMixedMulDivGame";
import { QuizScreen } from "@/components/QuizScreen";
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
            <h1 className="text-3xl font-bold bg-gradient-mixed bg-clip-text text-transparent">
              Mélange × et ÷
            </h1>
          </div>

          <Card className="p-8 text-center">
            <div className="w-24 h-24 bg-gradient-mixed rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">×÷</span>
            </div>
            <h2 className="text-2xl font-semibold mb-4">Prêt à commencer ?</h2>
            <p className="text-muted-foreground mb-6">
              Tu vas résoudre 10 questions mélangées : 5 multiplications et 5 divisions !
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
            <h1 className="text-3xl font-bold bg-gradient-mixed bg-clip-text text-transparent">
              Mélange × et ÷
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
            <h2 className="text-3xl font-bold mb-4">Félicitations !</h2>
            <div className="text-6xl font-bold mb-4">
              <span className="bg-gradient-mixed bg-clip-text text-transparent">
                {score}%
              </span>
            </div>
            <p className="text-xl mb-6">
              Score : {gameState.totalCorrect} bonne{gameState.totalCorrect > 1 ? 's' : ''} réponse{gameState.totalCorrect > 1 ? 's' : ''} sur {gameState.totalCorrect + gameState.totalWrong}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleResetGame} size="lg" className="gap-2">
                <RotateCcw className="h-5 w-5" />
                Recommencer
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate('/')}
                className="gap-2"
              >
                <ArrowLeft className="h-5 w-5" />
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