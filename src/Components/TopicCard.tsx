import { motion } from 'framer-motion';
import { TopicInfo } from '../types/types';

interface TopicCardProps {
  topic: TopicInfo;
  isSelected: boolean;
  isDisabled: boolean;
  onToggle: () => void;
  index: number;
}

export default function TopicCard({
  topic,
  isSelected,
  isDisabled,
  onToggle,
  index,
}: TopicCardProps) {
  const handleClick = () => {
    if (isDisabled && !isSelected) return;
    onToggle();
  };
  
  return (
    <motion.button
      className={`topic-card w-full ${isSelected ? 'selected' : ''} ${isDisabled && !isSelected ? 'disabled' : ''}`}
      onClick={handleClick}
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        delay: index * 0.08,
        type: 'spring',
        stiffness: 300,
        damping: 25
      }}
      whileTap={!isDisabled || isSelected ? { scale: 0.95 } : {}}
      style={{
        borderColor: isSelected ? topic.color : undefined,
        boxShadow: isSelected ? `0 0 20px ${topic.color}30, inset 0 0 20px ${topic.color}08` : undefined,
      }}
    >
      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold text-white"
          style={{ backgroundColor: topic.color }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500 }}
        >
          ✓
        </motion.div>
      )}
      
      {/* Emoji */}
      <motion.span
        className="topic-emoji"
        animate={isSelected ? { 
          scale: [1, 1.15, 1],
        } : {}}
        transition={{ duration: 0.4 }}
      >
        {topic.emoji}
      </motion.span>
      
      {/* Topic name */}
      <span 
        className="topic-name"
        style={{ color: isSelected ? topic.color : undefined }}
      >
        {topic.name}
      </span>
      
      {/* Glow effect when selected */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-[14px] sm:rounded-[18px] pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, ${topic.color}15 0%, transparent 70%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
}
