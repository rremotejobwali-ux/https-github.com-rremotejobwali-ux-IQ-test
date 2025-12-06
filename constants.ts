import { Question, QuestionCategory } from './types';

export const FALLBACK_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Which number completes the sequence? 2, 3, 5, 8, 12, ...",
    options: ["15", "16", "17", "18"],
    correctAnswerIndex: 2,
    category: QuestionCategory.NUMERICAL
  },
  {
    id: 2,
    text: "If all Bloops are Razzies and some Razzies are Zuzus, which of the following must be true?",
    options: ["All Bloops are Zuzus", "Some Zuzus are Bloops", "Some Razzies are Bloops", "None of the above"],
    correctAnswerIndex: 2,
    category: QuestionCategory.LOGICAL
  },
  {
    id: 3,
    text: "Select the word that is least like the others: Dog, Car, Cat, Bird",
    options: ["Dog", "Car", "Cat", "Bird"],
    correctAnswerIndex: 1,
    category: QuestionCategory.VERBAL
  },
  {
    id: 4,
    text: "1, 4, 9, 16, 25, ... What comes next?",
    options: ["30", "32", "36", "49"],
    correctAnswerIndex: 2,
    category: QuestionCategory.NUMERICAL
  },
  {
    id: 5,
    text: "Analogies: Finger is to Hand as Leaf is to ...",
    options: ["Tree", "Branch", "Blossom", "Bark"],
    correctAnswerIndex: 1, // Branch is the immediate parent structure usually
    category: QuestionCategory.VERBAL
  }
];

export const IQ_SCALE_BASE = 100;
export const POINTS_PER_QUESTION = 5; // Simplified scoring model
