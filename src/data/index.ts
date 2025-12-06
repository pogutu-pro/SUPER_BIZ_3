// Question category imports
import backToSchool from './questions/backToSchool.json';
import popCulture from './questions/popCulture.json';
import socialMedia from './questions/socialMedia.json';
import sportsGaming from './questions/sportsGaming.json';
import moviesSeries from './questions/moviesSeries.json';
import techTrends from './questions/techTrends.json';
import randomFun from './questions/randomFun.json';
import trueFalse from './questions/trueFalse.json';

// Export individual categories
export {
  backToSchool,
  popCulture,
  socialMedia,
  sportsGaming,
  moviesSeries,
  techTrends,
  randomFun,
  trueFalse,
};

// Export combined questions object (for backward compatibility)
export const questions = {
  backToSchool,
  popCulture,
  socialMedia,
  sportsGaming,
  moviesSeries,
  techTrends,
  randomFun,
  trueFalse,
};

// Export all questions as a flat array
export const allQuestions = [
  ...backToSchool,
  ...popCulture,
  ...socialMedia,
  ...sportsGaming,
  ...moviesSeries,
  ...techTrends,
  ...randomFun,
  ...trueFalse,
];

// Category metadata for UI
export const categories = [
  { id: 'backToSchool', name: 'Back to School', icon: '📚', count: backToSchool.length },
  { id: 'popCulture', name: 'Pop Culture', icon: '🎤', count: popCulture.length },
  { id: 'socialMedia', name: 'Social Media', icon: '📱', count: socialMedia.length },
  { id: 'sportsGaming', name: 'Sports & Gaming', icon: '🎮', count: sportsGaming.length },
  { id: 'moviesSeries', name: 'Movies & Series', icon: '🎬', count: moviesSeries.length },
  { id: 'techTrends', name: 'Tech Trends', icon: '💻', count: techTrends.length },
  { id: 'randomFun', name: 'Random Fun', icon: '🎲', count: randomFun.length },
  { id: 'trueFalse', name: 'True or False', icon: '✅', count: trueFalse.length },
];

// Type definitions
export interface Question {
  id: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  choices: string[];
  answer: string;
  explanation: string;
}

export type CategoryId = keyof typeof questions;
