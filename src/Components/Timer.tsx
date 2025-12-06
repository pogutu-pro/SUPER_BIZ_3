import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface TimerProps {
  duration: number;
  onTimeUp: () => void;
  isPaused?: boolean;
  key?: string | number;
}

export default function Timer({ duration, onTimeUp, isPaused = false }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasCalledTimeUp = useRef(false);
  
  // Reset when duration changes (new question)
  useEffect(() => {
    setTimeLeft(duration);
    hasCalledTimeUp.current = false;
  }, [duration]);
  
  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return;
    }
    
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          if (!hasCalledTimeUp.current) {
            hasCalledTimeUp.current = true;
            setTimeout(onTimeUp, 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onTimeUp, isPaused]);
  
  // Calculate progress for SVG
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = (timeLeft / duration) * circumference;
  
  // Determine color state
  const getColorClass = () => {
    if (timeLeft <= 3) return 'danger';
    if (timeLeft <= 5) return 'warning';
    return 'safe';
  };
  
  const colorClass = getColorClass();
  
  // Color values for text
  const textColor = {
    safe: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  }[colorClass];
  
  return (
    <div className="timer-ring">
      <svg width="120" height="120" viewBox="0 0 120 120">
        {/* Gradient definition */}
        <defs>
          <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={textColor} />
            <stop offset="100%" stopColor={textColor} stopOpacity="0.5" />
          </linearGradient>
        </defs>
        
        {/* Background ring */}
        <circle
          className="ring-bg"
          cx="60"
          cy="60"
          r={radius}
        />
        
        {/* Progress ring */}
        <motion.circle
          className={`ring-progress ${colorClass}`}
          cx="60"
          cy="60"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          initial={false}
          animate={{
            strokeDashoffset: circumference - progress,
          }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </svg>
      
      {/* Timer text */}
      <div className="timer-text">
        <motion.span
          className="timer-seconds"
          style={{ color: textColor }}
          key={timeLeft}
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {timeLeft}
        </motion.span>
        <span className="timer-label">secs</span>
      </div>
    </div>
  );
}
