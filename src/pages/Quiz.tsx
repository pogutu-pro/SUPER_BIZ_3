import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuizStore } from '../Store/quizStore';
import Timer from '../Components/Timer';
import QuestionCard from '../Components/QuestionCard';
import ProgressBar from '../Components/ProgressBar';

export default function Quiz() {
  const navigate = useNavigate();
  const {
    isQuizActive,
    isQuizComplete,
    questions,
    answers,
    currentQuestionIndex,
    timePerQuestion,
    getCurrentQuestion,
    getProgress,
    submitAnswer,
    timeOut,
  } = useQuizStore();
  
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [timerKey, setTimerKey] = useState(0);
  
  const currentQuestion = getCurrentQuestion();
  const progress = getProgress();
  
  // Redirect if no active quiz
  useEffect(() => {
    if (!isQuizActive && !isQuizComplete && questions.length === 0) {
      navigate('/');
    }
  }, [isQuizActive, isQuizComplete, questions, navigate]);
  
  // Redirect to results when complete
  useEffect(() => {
    if (isQuizComplete) {
      navigate('/results');
    }
  }, [isQuizComplete, navigate]);
  
  // Reset state when question changes
  useEffect(() => {
    setShowResult(false);
    setSelectedAnswer(null);
    setTimerKey((prev) => prev + 1);
  }, [currentQuestionIndex]);
  
  // Handle answer selection
  const handleAnswer = useCallback((answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    // Wait for feedback, then submit
    setTimeout(() => {
      submitAnswer(answer);
    }, 1200);
  }, [showResult, submitAnswer]);
  
  // Handle timeout
  const handleTimeUp = useCallback(() => {
    if (showResult) return;
    
    setShowResult(true);
    setSelectedAnswer(null);
    
    // Show correct answer briefly
    setTimeout(() => {
      timeOut();
    }, 1200);
  }, [showResult, timeOut]);
  
  if (!currentQuestion) {
    return (
      <div className="min-h-screen min-h-[100dvh] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 sm:w-12 sm:h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-secondary text-sm sm:text-base">Loading...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col safe-area-top safe-area-bottom">
      {/* Animated background */}
      <div className="bg-animated" />
      
      {/* Header - compact on mobile */}
      <header className="sticky top-0 z-20 p-3 sm:p-4 pt-12 sm:pt-4">
        <div className="max-w-xl mx-auto">
          <div className="glass-card-sm p-2.5 sm:p-3 flex items-center justify-between gap-2">
            {/* Progress */}
            <div className="flex-1 overflow-hidden">
              <ProgressBar
                current={progress.current}
                total={progress.total}
                answers={answers}
              />
            </div>
            
            {/* Question counter */}
            <div className="text-xs sm:text-sm font-semibold text-secondary whitespace-nowrap pl-2">
              {progress.current}/{progress.total}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-4 sm:py-8 relative z-10">
        <div className="w-full max-w-xl">
          {/* Timer - smaller on mobile */}
          <motion.div
            className="flex justify-center mb-5 sm:mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Timer
              key={timerKey}
              duration={timePerQuestion}
              onTimeUp={handleTimeUp}
              isPaused={showResult}
            />
          </motion.div>
          
          {/* Question Card */}
          <AnimatePresence mode="wait">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              onAnswer={handleAnswer}
              showResult={showResult}
              selectedAnswer={selectedAnswer}
            />
          </AnimatePresence>
        </div>
      </main>
      
      {/* Footer hint */}
      <footer className="py-3 sm:py-4 text-center">
        <motion.p
          className="text-xs text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {showResult ? 'Next question coming...' : 'Tap an answer to continue'}
        </motion.p>
      </footer>
    </div>
  );
}
