import { create } from 'zustand';
import { 
  Question, 
  QuizAnswer, 
  QuizResult, 
  SelectableTopic, 
  Topic, 
  TopicScore 
} from '../types/types';
import { questions as questionsData } from '../data';

// Map topic IDs to their JSON keys
const topicToJsonKey: Record<Topic, keyof typeof questionsData> = {
  'back-to-school': 'backToSchool',
  'pop-culture': 'popCulture',
  'social-media': 'socialMedia',
  'movies-series': 'moviesSeries',
  'sports-gaming': 'sportsGaming',
  'tech-trends': 'techTrends',
  'random-fun': 'randomFun',
  'true-false': 'trueFalse',
};

// Shuffle array using Fisher-Yates algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Get questions for a specific topic
function getQuestionsForTopic(topic: Topic, count: number): Question[] {
  const jsonKey = topicToJsonKey[topic];
  const topicQuestions = questionsData[jsonKey] as Question[];
  const shuffled = shuffleArray(topicQuestions);
  return shuffled.slice(0, count);
}

// Build the full question set for a quiz
function buildQuestionSet(selectedTopics: SelectableTopic[]): Question[] {
  const questions: Question[] = [];
  
  // 1. Back to School (3 questions) - COMPULSORY START
  questions.push(...getQuestionsForTopic('back-to-school', 3));
  
  // 2. Selected topics (5 questions each)
  for (const topic of selectedTopics) {
    questions.push(...getQuestionsForTopic(topic, 5));
  }
  
  // 3. True/False (3 questions) - COMPULSORY END
  questions.push(...getQuestionsForTopic('true-false', 3));
  
  return questions;
}

// Calculate topic scores from answers
function calculateTopicScores(questions: Question[], answers: QuizAnswer[]): TopicScore[] {
  const scoreMap = new Map<Topic, { correct: number; total: number }>();
  
  questions.forEach((question, index) => {
    const answer = answers[index];
    const topic = question.topic;
    
    if (!scoreMap.has(topic)) {
      scoreMap.set(topic, { correct: 0, total: 0 });
    }
    
    const score = scoreMap.get(topic)!;
    score.total += 1;
    if (answer?.isCorrect) {
      score.correct += 1;
    }
  });
  
  return Array.from(scoreMap.entries()).map(([topic, score]) => ({
    topic,
    correct: score.correct,
    total: score.total,
  }));
}

interface QuizState {
  // Setup
  selectedTopics: SelectableTopic[];
  
  // Quiz state
  currentQuestionIndex: number;
  questions: Question[];
  answers: QuizAnswer[];
  isQuizActive: boolean;
  isQuizComplete: boolean;
  
  // Timer
  timePerQuestion: number;
  currentQuestionStartTime: number;
  
  // Result
  result: QuizResult | null;
  
  // Actions
  toggleTopic: (topic: SelectableTopic) => void;
  canStartQuiz: () => boolean;
  startQuiz: () => void;
  submitAnswer: (selectedAnswer: string | null) => void;
  timeOut: () => void;
  getCurrentQuestion: () => Question | null;
  getProgress: () => { current: number; total: number };
  resetQuiz: () => void;
  goHome: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  // Initial state
  selectedTopics: [],
  currentQuestionIndex: 0,
  questions: [],
  answers: [],
  isQuizActive: false,
  isQuizComplete: false,
  timePerQuestion: 10, // 10 seconds
  currentQuestionStartTime: 0,
  result: null,
  
  // Toggle topic selection (max 3)
  toggleTopic: (topic: SelectableTopic) => {
    set((state) => {
      const isSelected = state.selectedTopics.includes(topic);
      
      if (isSelected) {
        // Remove topic
        return {
          selectedTopics: state.selectedTopics.filter((t) => t !== topic),
        };
      } else {
        // Add topic (max 3)
        if (state.selectedTopics.length >= 3) {
          return state; // Don't add more than 3
        }
        return {
          selectedTopics: [...state.selectedTopics, topic],
        };
      }
    });
  },
  
  // Check if quiz can start (3 topics selected)
  canStartQuiz: () => {
    return get().selectedTopics.length === 3;
  },
  
  // Start the quiz
  startQuiz: () => {
    const { selectedTopics } = get();
    const questions = buildQuestionSet(selectedTopics);
    
    set({
      questions,
      currentQuestionIndex: 0,
      answers: [],
      isQuizActive: true,
      isQuizComplete: false,
      currentQuestionStartTime: Date.now(),
      result: null,
    });
  },
  
  // Submit an answer
  submitAnswer: (selectedAnswer: string | null) => {
    const { 
      questions, 
      currentQuestionIndex, 
      answers, 
      currentQuestionStartTime,
      selectedTopics 
    } = get();
    
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    
    const timeTaken = (Date.now() - currentQuestionStartTime) / 1000;
    const isCorrect = selectedAnswer === currentQuestion.answer;
    
    const newAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
      timeTaken,
    };
    
    const newAnswers = [...answers, newAnswer];
    const isLastQuestion = currentQuestionIndex >= questions.length - 1;
    
    if (isLastQuestion) {
      // Calculate final result
      const topicScores = calculateTopicScores(questions, newAnswers);
      const totalScore = newAnswers.filter((a) => a.isCorrect).length;
      const totalTime = newAnswers.reduce((sum, a) => sum + a.timeTaken, 0);
      const averageTime = totalTime / newAnswers.length;
      
      const result: QuizResult = {
        selectedTopics,
        answers: newAnswers,
        topicScores,
        totalScore,
        totalQuestions: questions.length,
        averageTime,
        completedAt: new Date().toISOString(),
      };
      
      // Save to localStorage
      const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      savedResults.push(result);
      localStorage.setItem('quizResults', JSON.stringify(savedResults));
      
      set({
        answers: newAnswers,
        isQuizActive: false,
        isQuizComplete: true,
        result,
      });
    } else {
      // Move to next question
      set({
        answers: newAnswers,
        currentQuestionIndex: currentQuestionIndex + 1,
        currentQuestionStartTime: Date.now(),
      });
    }
  },
  
  // Handle timeout (no answer submitted)
  timeOut: () => {
    get().submitAnswer(null);
  },
  
  // Get current question
  getCurrentQuestion: () => {
    const { questions, currentQuestionIndex } = get();
    return questions[currentQuestionIndex] || null;
  },
  
  // Get progress
  getProgress: () => {
    const { questions, currentQuestionIndex } = get();
    return {
      current: currentQuestionIndex + 1,
      total: questions.length,
    };
  },
  
  // Reset quiz (retry with same topics)
  resetQuiz: () => {
    const { selectedTopics } = get();
    const questions = buildQuestionSet(selectedTopics);
    
    set({
      questions,
      currentQuestionIndex: 0,
      answers: [],
      isQuizActive: true,
      isQuizComplete: false,
      currentQuestionStartTime: Date.now(),
      result: null,
    });
  },
  
  // Go back to home
  goHome: () => {
    set({
      selectedTopics: [],
      currentQuestionIndex: 0,
      questions: [],
      answers: [],
      isQuizActive: false,
      isQuizComplete: false,
      result: null,
    });
  },
}));
