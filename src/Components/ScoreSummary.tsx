import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { QuizResult, getTopicInfo } from '../types/types';

interface ScoreSummaryProps {
  result: QuizResult;
}

export default function ScoreSummary({ result }: ScoreSummaryProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const percentage = Math.round((result.totalScore / result.totalQuestions) * 100);
  
  // Animate score count up
  useEffect(() => {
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
  }, [percentage]);
  
  // SVG ring calculations
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (displayScore / 100) * circumference;
  
  // Get grade and message
  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', message: '🔥 Absolutely Brilliant!', color: '#22c55e' };
    if (percentage >= 80) return { grade: 'A', message: '⭐ Excellent Work!', color: '#22c55e' };
    if (percentage >= 70) return { grade: 'B', message: '👏 Great Job!', color: '#3b82f6' };
    if (percentage >= 60) return { grade: 'C', message: '👍 Good Effort!', color: '#f59e0b' };
    if (percentage >= 50) return { grade: 'D', message: '💪 Keep Practicing!', color: '#f97316' };
    return { grade: 'F', message: '📚 Study More!', color: '#ef4444' };
  };
  
  const { message } = getGrade();
  
  return (
    <div className="text-center">
      {/* Score ring */}
      <motion.div
        className="score-ring mx-auto mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          
          {/* Background ring */}
          <circle
            className="ring-bg"
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="12"
          />
          
          {/* Progress ring */}
          <motion.circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progressOffset}
            transform="rotate(-90 100 100)"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: progressOffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>
        
        {/* Center content */}
        <div className="score-center">
          <motion.span
            className="score-percentage"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            {displayScore}%
          </motion.span>
          <span className="score-label">
            {result.totalScore}/{result.totalQuestions} correct
          </span>
        </div>
      </motion.div>
      
      {/* Message */}
      <motion.h3
        className="text-xl font-bold mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        {message}
      </motion.h3>
      
      {/* Stats */}
      <motion.div
        className="flex justify-center gap-6 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">
            {result.averageTime.toFixed(1)}s
          </div>
          <div className="text-xs text-gray-500">Avg. Time</div>
        </div>
        <div className="w-px bg-white/10" />
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">
            {result.totalScore}
          </div>
          <div className="text-xs text-gray-500">Correct</div>
        </div>
        <div className="w-px bg-white/10" />
        <div className="text-center">
          <div className="text-2xl font-bold text-red-400">
            {result.totalQuestions - result.totalScore}
          </div>
          <div className="text-xs text-gray-500">Wrong</div>
        </div>
      </motion.div>
      
      {/* Topic breakdown */}
      <motion.div
        className="glass-card p-4 text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <h4 className="text-sm font-semibold text-gray-400 mb-3">Topic Breakdown</h4>
        <div className="space-y-2">
          {result.topicScores.map((score, index) => {
            const topicInfo = getTopicInfo(score.topic);
            const topicPercent = Math.round((score.correct / score.total) * 100);
            
            return (
              <motion.div
                key={score.topic}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
              >
                <div className="flex items-center gap-2">
                  <span>{topicInfo.emoji}</span>
                  <span className="text-sm">{topicInfo.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span 
                    className="text-sm font-semibold"
                    style={{ color: topicPercent >= 60 ? '#22c55e' : '#ef4444' }}
                  >
                    {score.correct}/{score.total}
                  </span>
                  <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ 
                        backgroundColor: topicPercent >= 60 ? '#22c55e' : '#ef4444',
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${topicPercent}%` }}
                      transition={{ delay: 1.5 + index * 0.1, duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
