import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Question, getTopicInfo } from '../types/types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: string) => void;
  showResult: boolean;
  selectedAnswer: string | null;
}

export default function QuestionCard({
  question,
  onAnswer,
  showResult,
  selectedAnswer,
}: QuestionCardProps) {
  const [localSelected, setLocalSelected] = useState<string | null>(null);
  const topicInfo = getTopicInfo(question.topic);
  
  const handleSelect = (choice: string) => {
    if (showResult || localSelected) return;
    setLocalSelected(choice);
    
    // Small delay for animation before submitting
    setTimeout(() => {
      onAnswer(choice);
    }, 250);
  };
  
  const getOptionState = (choice: string) => {
    if (!showResult && !localSelected) return '';
    
    const isSelected = choice === localSelected || choice === selectedAnswer;
    const isCorrect = choice === question.answer;
    
    if (showResult) {
      if (isCorrect) return 'correct';
      if (isSelected && !isCorrect) return 'incorrect';
    }
    
    if (isSelected) return 'selected';
    return 'disabled';
  };
  
  const optionLetters = ['A', 'B', 'C', 'D'];
  
  return (
    <motion.div
      className="w-full relative"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35 }}
    >
      {/* Question Number indicator */}
      <div className="flex justify-between items-end mb-4 px-2">
        <motion.div
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 }}
        >
           <span className="text-secondary text-sm font-medium uppercase tracking-wider">Question</span>
           <div className="flex items-baseline">
             <span className="text-2xl font-black text-primary leading-none">05</span>
             <span className="text-muted text-sm font-medium ml-1">/ 21</span>
           </div>
        </motion.div>

        {/* Topic Pill */}
        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          style={{ borderColor: `${topicInfo.color}30` }}
        >
          <span className="text-lg leading-none">{topicInfo.emoji}</span>
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: topicInfo.color }}>{topicInfo.name}</span>
        </motion.div>
      </div>
      
      {/* Premium Question Card */}
      <motion.div
        className="glass-card relative overflow-hidden p-8 sm:p-10 mb-8 sm:mb-10 border-t-4 flex items-center justify-center min-h-[200px] sm:min-h-[240px]"
        style={{ borderTopColor: topicInfo.color }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
      >
        {/* Decorative background glow */}
        <div 
          className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"
          style={{ backgroundColor: topicInfo.color }}
        />
        
        <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-primary leading-tight relative z-10 font-display drop-shadow-sm">
          {question.question}
        </p>
      </motion.div>
      
      {/* Answer options */}
      <div className="space-y-3 sm:space-y-4">
        {question.choices.map((choice, index) => {
          const state = getOptionState(choice);
          
          return (
            <motion.button
              key={`${question.id}-${index}`}
              className={`answer-option group ${state}`}
              onClick={() => handleSelect(choice)}
              disabled={!!localSelected || showResult}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.08 }}
              whileHover={!localSelected && !showResult ? { scale: 1.01, x: 4 } : {}}
              whileTap={!localSelected && !showResult ? { scale: 0.98 } : {}}
            >
              <div 
                className="option-letter"
                style={!state ? { backgroundColor: `${topicInfo.color}15`, color: topicInfo.color } : {}}
              >
                {optionLetters[index]}
              </div>
              <span className="flex-1 text-left font-medium text-lg leading-snug">{choice}</span>
              
              {/* Selection indicator bubble */}
               {!showResult && (
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${localSelected === choice ? 'border-purple-500 bg-purple-500' : 'border-gray-300 dark:border-gray-600 group-hover:border-purple-400'}`}>
                    {localSelected === choice && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
               )}

              {/* Correct/incorrect icons */}
              {showResult && choice === question.answer && (
                <motion.span
                  className="ml-2 text-xl text-green-500 bg-green-500/10 p-1 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  ✓
                </motion.span>
              )}
              {showResult && state === 'incorrect' && (
                <motion.span
                  className="ml-2 text-xl text-red-500 bg-red-500/10 p-1 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  ✗
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
      
      {/* Explanation (shown after answer) */}
      <AnimatePresence>
        {showResult && question.explanation && (
          <motion.div
            className="mt-6 p-5 glass-card-sm border-l-4 border-purple-500 bg-purple-500/5"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex gap-3">
               <span className="text-2xl mt-0.5">💡</span>
               <div>
                  <h4 className="font-bold text-sm text-purple-500 uppercase tracking-wide mb-1">Did you know?</h4>
                  <p className="text-base text-secondary leading-relaxed">
                    {question.explanation}
                  </p>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
