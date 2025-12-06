import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../Store/quizStore';
import { SELECTABLE_TOPICS, SelectableTopic } from '../types/types';
import TopicCard from '../Components/TopicCard';

export default function Home() {
  const navigate = useNavigate();
  const { selectedTopics, toggleTopic, canStartQuiz, startQuiz } = useQuizStore();

  const handleStartQuiz = () => {
    if (canStartQuiz()) {
      startQuiz();
      navigate('/quiz');
    }
  };

  const isTopicDisabled = selectedTopics.length >= 3;

  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col safe-area-top safe-area-bottom">
      {/* Animated background */}
      <div className="bg-animated" />

      {/* Main content:
         1. justify-center: Vertically centers the content group.
         2. sm:gap-12: Enforces strict spacing between Header, Cards, and Button on desktop.
      */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-8 relative z-10 overflow-y-auto sm:gap-12">
        <motion.div
          // Removed bottom margins on desktop (sm:mb-0) because parent 'gap' handles it now
          className="text-center w-full max-w-4xl mb-4 sm:mb-0 pt-2 sm:pt-0"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo/Title */}
          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-2 sm:mb-3 font-display"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <span className="gradient-text text-glow">SUPER BIZ 3</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-sm sm:text-lg md:text-xl text-secondary font-medium px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Test fast. Learn faster. ⚡
          </motion.p>
        </motion.div>

        {/* Topic selection - centered container */}
        <motion.div
          // Removed sm:mb-16. Gap handles desktop spacing. Kept mb-28 for mobile scroll clearance.
          className="w-full max-w-4xl mx-auto mb-28 sm:mb-0 px-4 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {/* Selection counter */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5 sm:mb-6">
            <h2 className="text-base sm:text-xl md:text-2xl font-bold text-primary">
              Pick 3 Topics
            </h2>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
              <motion.span
                className="text-base sm:text-xl md:text-2xl font-bold"
                style={{
                  color: selectedTopics.length === 3 ? '#22c55e' : '#8b5cf6'
                }}
                key={selectedTopics.length}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
              >
                {selectedTopics.length}
              </motion.span>
              <span className="text-muted text-xs sm:text-sm md:text-base">/3</span>
            </div>
          </div>

          {/* Topic grid - Mobile: 2×3 | Desktop: 3×2 centered */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-xl sm:max-w-2xl mx-auto justify-items-center">
            {SELECTABLE_TOPICS.map((topic, index) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                isSelected={selectedTopics.includes(topic.id as SelectableTopic)}
                isDisabled={isTopicDisabled}
                onToggle={() => toggleTopic(topic.id as SelectableTopic)}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Action area */}
        <motion.div
          // sm:mt-0: Removed top margin, relying on parent gap.
          // sm:static: Ensures it flows naturally in the centered flex container on desktop.
          className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-lg border-t border-white/5 z-50 sm:static sm:bg-transparent sm:border-0 sm:p-0 sm:mt-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="max-w-md mx-auto w-full">
            <motion.button
              className="btn-primary w-full text-base sm:text-lg shadow-lg shadow-primary/20"
              onClick={handleStartQuiz}
              disabled={!canStartQuiz()}
              whileTap={canStartQuiz() ? { scale: 0.97 } : {}}
              whileHover={
                canStartQuiz()
                  ? { scale: 1.02, boxShadow: '0 8px 30px rgba(139, 92, 246, 0.4)' }
                  : {}
              }
            >
              <span className="mr-2">🚀</span>
              {canStartQuiz() ? 'START QUIZ' : `Select ${3 - selectedTopics.length} more`}
            </motion.button>

            {/* Subtle info footer */}
            <div className="flex items-center justify-center gap-4 mt-3 text-xs sm:text-sm text-secondary font-medium opacity-80">
              <span className="flex items-center gap-1.5">
                <span>⏱️</span> 10s / q
              </span>
              <span className="w-1 h-1 rounded-full bg-secondary opacity-30"></span>
              <span className="flex items-center gap-1.5">
                <span>🎯</span> 21 qs
              </span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer - minimal on mobile */}
      <footer className="py-3 sm:py-4 text-center text-xs text-muted">
        <p>Made with ❤️ for Kenyan students</p>
      </footer>
    </div>
  );
}
