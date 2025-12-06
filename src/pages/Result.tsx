import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuizStore } from '../Store/quizStore';
import { getTopicInfo } from '../types/types';

// Confetti particle component
function Confetti() {
  const colors = ['#8b5cf6', '#ec4899', '#22c55e', '#3b82f6', '#f59e0b'];
  const particles = Array.from({ length: 40 });
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          }}
          initial={{ 
            y: -20, 
            opacity: 1,
            rotate: 0,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{ 
            y: '100vh',
            opacity: 0,
            rotate: Math.random() * 720 - 360,
          }}
          transition={{ 
            duration: Math.random() * 2 + 2,
            delay: Math.random() * 0.5,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

export default function Result() {
  const navigate = useNavigate();
  const { result, resetQuiz, goHome } = useQuizStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);
  
  // Redirect if no result
  useEffect(() => {
    if (!result) {
      navigate('/');
    }
  }, [result, navigate]);
  
  // Show confetti for high scores
  useEffect(() => {
    if (result) {
      const percentage = (result.totalScore / result.totalQuestions) * 100;
      if (percentage >= 70) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    }
  }, [result]);
  
  // Animate score count up
  useEffect(() => {
    if (!result) return;
    
    const percentage = Math.round((result.totalScore / result.totalQuestions) * 100);
    const duration = 1500;
    const steps = 30;
    const increment = percentage / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= percentage) {
        setDisplayScore(percentage);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [result]);
  
  const handleRetry = () => {
    resetQuiz();
    navigate('/quiz');
  };
  
  const handleNewTopics = () => {
    goHome();
    navigate('/');
  };
  
  const handleShare = () => {
    if (!result) return;
    
    const percentage = Math.round((result.totalScore / result.totalQuestions) * 100);
    const emoji = percentage >= 80 ? '🔥' : percentage >= 60 ? '⭐' : '💪';
    
    const text = `${emoji} I scored ${result.totalScore}/${result.totalQuestions} (${percentage}%) on Super Biz 3! 

Can you beat my score? 🎯

Play now: ${window.location.origin}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Super Biz 3 Score',
        text: text,
      }).catch(() => shareToWhatsApp(text));
    } else {
      shareToWhatsApp(text);
    }
  };
  
  const shareToWhatsApp = (text: string) => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };
  
  if (!result) {
    return (
      <div className="min-h-screen min-h-[100dvh] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 sm:w-12 sm:h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-secondary text-sm sm:text-base">Loading results...</p>
        </div>
      </div>
    );
  }
  
  const percentage = Math.round((result.totalScore / result.totalQuestions) * 100);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (displayScore / 100) * circumference;
  
  // Get grade and message
  const getGrade = () => {
    if (percentage >= 90) return { message: '🔥 Brilliant!', emoji: '🏆' };
    if (percentage >= 80) return { message: '⭐ Excellent!', emoji: '🌟' };
    if (percentage >= 70) return { message: '👏 Great Job!', emoji: '✨' };
    if (percentage >= 60) return { message: '👍 Good!', emoji: '💪' };
    if (percentage >= 50) return { message: '📖 Keep Going!', emoji: '📚' };
    return { message: '💡 Study More!', emoji: '📊' };
  };
  
  const { message, emoji } = getGrade();
  
  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col safe-area-top safe-area-bottom">
      {/* Animated background */}
      <div className="bg-animated" />
      
      {/* Confetti */}
      {showConfetti && <Confetti />}
      
      {/* Main content - scrollable */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-8 relative z-10 overflow-y-auto w-full">
        <div className="w-full max-w-lg mx-auto py-4">
          
          {/* Header */}
          <motion.div
            className="text-center mb-8 pt-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
               className="inline-block mb-3 text-6xl drop-shadow-2xl filter"
               initial={{ scale: 0, rotate: -20 }}
               animate={{ scale: 1, rotate: 0 }}
               transition={{ type: "spring", bounce: 0.5 }}
            >
               {emoji}
            </motion.div>
            <h1 className="text-3xl font-black text-primary mb-1 tracking-tight">
              {message}
            </h1>
            <p className="text-secondary font-medium">You completed the quiz!</p>
          </motion.div>
          
          {/* Main Score Card */}
          <motion.div
            className="glass-card relative overflow-hidden p-6 sm:p-8 mb-6 border-t-4 border-purple-500"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
             {/* Background decoration */}
             <div className="absolute -top-20 -right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
             <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col items-center relative z-10">
               <div className="mb-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-secondary">Your Score</div>
               <div className="flex items-baseline relative">
                  <span className="text-6xl sm:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500 leading-none tracking-tighter filter drop-shadow-sm">
                     {displayScore}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-muted ml-1">%</span>
               </div>
               
               <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6 mb-2 w-full">
                  <div className="flex flex-col items-center flex-1">
                     <span className="text-xl sm:text-2xl font-bold text-green-500">{result.totalScore}</span>
                     <span className="text-[10px] sm:text-xs font-bold uppercase text-muted tracking-wider">Correct</span>
                  </div>
                  <div className="w-px h-8 sm:h-10 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="flex flex-col items-center flex-1">
                     <span className="text-xl sm:text-2xl font-bold text-red-500">{result.totalQuestions - result.totalScore}</span>
                     <span className="text-[10px] sm:text-xs font-bold uppercase text-muted tracking-wider">Wrong</span>
                  </div>
                  <div className="w-px h-8 sm:h-10 bg-gray-200 dark:bg-gray-700"></div>
                   <div className="flex flex-col items-center flex-1">
                     <span className="text-xl sm:text-2xl font-bold text-gray-500 dark:text-gray-300">{result.averageTime.toFixed(0)}<span className="text-sm align-top">s</span></span>
                     <span className="text-[10px] sm:text-xs font-bold uppercase text-muted tracking-wider">Avg Time</span>
                  </div>
               </div>
            </div>
          </motion.div>
          
          {/* Topic Breakdown */}
          <motion.div
            className="mb-24 sm:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="text-xs sm:text-sm font-bold uppercase text-secondary tracking-wider mb-4 px-1">
              Topic Performance
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {result.topicScores.map((score, index) => {
                const topicInfo = getTopicInfo(score.topic);
                const topicPercent = Math.round((score.correct / score.total) * 100);
                const isGood = topicPercent >= 60;
                
                return (
                  <motion.div
                    key={score.topic}
                    className="glass-card-sm p-3 sm:p-4 flex items-center gap-3 sm:gap-4 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div 
                     className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                     style={{ backgroundColor: `${topicInfo.color}15` }}
                    >
                     {topicInfo.emoji}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-bold text-primary truncate">
                          {topicInfo.name}
                        </span>
                        <div className="flex items-baseline gap-1">
                           <span className={`font-bold ${isGood ? 'text-green-500' : 'text-red-500'}`}>{topicPercent}%</span>
                           <span className="text-xs text-muted">({score.correct}/{score.total})</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: isGood ? '#22c55e' : '#ef4444' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${topicPercent}%` }}
                          transition={{ delay: 0.7 + index * 0.1, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
          
          {/* Action Buttons - Fixed at bottom for mobile */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-lg border-t border-white/5 z-50 sm:static sm:bg-transparent sm:border-0 sm:p-0 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="max-w-lg mx-auto space-y-3">
              {/* Share button */}
              <button
                className="btn-primary w-full shadow-lg shadow-purple-500/20"
                onClick={handleShare}
              >
                <span className="mr-2">📤</span>
                Share Score
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  className="btn-secondary hover:bg-white dark:hover:bg-white/10"
                  onClick={handleRetry}
                >
                  <span className="mr-1.5">🔄</span>
                  Retry
                </button>
                <button
                  className="btn-secondary hover:bg-white dark:hover:bg-white/10"
                  onClick={handleNewTopics}
                >
                  <span className="mr-1.5">🏠</span>
                  Home
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-3 text-center text-xs text-muted">
        <p>Challenge your friends! 🎯</p>
      </footer>
    </div>
  );
}
