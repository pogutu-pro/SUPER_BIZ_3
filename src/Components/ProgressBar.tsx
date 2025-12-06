import { motion } from 'framer-motion';
import { QuizAnswer } from '../types/types';

interface ProgressBarProps {
  current: number;
  total: number;
  answers: QuizAnswer[];
}

export default function ProgressBar({ current, total, answers }: ProgressBarProps) {
  // Show max 15 dots, then collapse
  const maxDots = 15;
  const showDots = total <= maxDots;
  
  if (showDots) {
    return (
      <div className="progress-bar">
        {Array.from({ length: total }).map((_, index) => {
          let state = '';
          
          if (index < answers.length) {
            state = answers[index].isCorrect ? 'completed' : 'incorrect';
          } else if (index === current - 1) {
            state = 'current';
          }
          
          return (
            <motion.div
              key={index}
              className={`progress-dot ${state}`}
              initial={index === current - 1 ? { scale: 0 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500 }}
            />
          );
        })}
      </div>
    );
  }
  
  // Compact version for many questions
  const progress = (current / total) * 100;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const incorrectCount = answers.filter((a) => !a.isCorrect).length;
  
  return (
    <div className="flex items-center gap-4">
      {/* Progress bar */}
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      {/* Stats */}
      <div className="flex items-center gap-3 text-sm font-medium">
        <span className="text-green-400">{correctCount}✓</span>
        <span className="text-red-400">{incorrectCount}✗</span>
      </div>
    </div>
  );
}
