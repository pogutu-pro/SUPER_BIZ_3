// ============================================
// SUPER BIZ 3 - TYPE DEFINITIONS
// ============================================

export type SelectableTopic =
  | 'pop-culture'
  | 'social-media'
  | 'movies-series'
  | 'sports-gaming'
  | 'tech-trends'
  | 'random-fun';

export type CompulsoryTopic = 'back-to-school' | 'true-false';

export type Topic = SelectableTopic | CompulsoryTopic;

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface TopicInfo {
  id: Topic;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export interface Question {
  id: string;
  topic: Topic;
  difficulty: Difficulty;
  question: string;
  choices: string[];
  answer: string;
  explanation?: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedAnswer: string | null;
  isCorrect: boolean;
  timeTaken: number; // seconds
}

export interface TopicScore {
  topic: Topic;
  correct: number;
  total: number;
}

export interface QuizResult {
  selectedTopics: SelectableTopic[];
  answers: QuizAnswer[];
  topicScores: TopicScore[];
  totalScore: number;
  totalQuestions: number;
  averageTime: number;
  completedAt: string;
}

// Topic metadata for UI
export const SELECTABLE_TOPICS: TopicInfo[] = [
  {
    id: 'pop-culture',
    name: 'Pop Culture',
    emoji: '🎵',
    description: 'Music, artists & viral hits',
    color: '#ec4899'
  },
  {
    id: 'social-media',
    name: 'Social Media',
    emoji: '📱',
    description: 'Memes, trends & challenges',
    color: '#3b82f6'
  },
  {
    id: 'movies-series',
    name: 'Movies & Series',
    emoji: '🎬',
    description: 'Netflix, Nollywood & more',
    color: '#f59e0b'
  },
  {
    id: 'sports-gaming',
    name: 'Sports & Gaming',
    emoji: '⚽',
    description: 'EPL, FIFA & esports',
    color: '#22c55e'
  },
  {
    id: 'tech-trends',
    name: 'Tech Trends',
    emoji: '💻',
    description: 'Apps, AI & gadgets',
    color: '#06b6d4'
  },
  {
    id: 'random-fun',
    name: 'Random Fun',
    emoji: '🧠',
    description: 'Facts, riddles & trivia',
    color: '#8b5cf6'
  }
];

export const COMPULSORY_TOPICS: TopicInfo[] = [
  {
    id: 'back-to-school',
    name: 'Back to School',
    emoji: '📚',
    description: 'High school knowledge warmup',
    color: '#6366f1'
  },
  {
    id: 'true-false',
    name: 'True or False',
    emoji: '✅',
    description: 'Rapid-fire finish',
    color: '#10b981'
  }
];

export const ALL_TOPICS: TopicInfo[] = [...COMPULSORY_TOPICS, ...SELECTABLE_TOPICS];

export const getTopicInfo = (topicId: Topic): TopicInfo => {
  return ALL_TOPICS.find(t => t.id === topicId) || SELECTABLE_TOPICS[0];
};
