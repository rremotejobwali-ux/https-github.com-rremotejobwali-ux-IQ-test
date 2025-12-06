export enum QuestionCategory {
  LOGICAL = 'Logical Reasoning',
  NUMERICAL = 'Numerical Ability',
  VERBAL = 'Verbal Intelligence',
  PATTERN = 'Pattern Recognition'
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number; // 0-3
  category: QuestionCategory;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: Record<number, number>; // Question ID -> Selected Option Index
  startTime: number;
  endTime: number | null;
  questions: Question[];
  status: 'idle' | 'loading' | 'active' | 'analyzing' | 'completed' | 'error';
}

export interface AnalysisResult {
  iqScore: number; // Approximate calculated IQ
  summary: string;
  strengths: string[];
  weaknesses: string[];
  categoryScores: Record<string, number>; // Normalized 0-100 for chart
}