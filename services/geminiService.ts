import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Question, QuestionCategory, AnalysisResult } from "../types";
import { FALLBACK_QUESTIONS, IQ_SCALE_BASE } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found, using fallback mode.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Define Schema for Questions
const questionSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      text: { type: Type.STRING, description: "The question text" },
      options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4 multiple choice options" },
      correctAnswerIndex: { type: Type.INTEGER, description: "Index of the correct answer (0-3)" },
      category: { type: Type.STRING, description: "Category: Logical Reasoning, Numerical Ability, Verbal Intelligence, or Pattern Recognition" },
    },
    required: ["text", "options", "correctAnswerIndex", "category"],
  },
};

export const generateQuestions = async (): Promise<Question[]> => {
  const client = getClient();
  if (!client) return FALLBACK_QUESTIONS;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 10 challenging IQ test questions. 
      Mix the following categories: Logical Reasoning, Numerical Ability, Verbal Intelligence, and text-based Pattern Recognition.
      Ensure clear, unambiguous answers. Return purely a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: questionSchema,
        temperature: 0.7,
      },
    });

    const rawData = response.text;
    if (!rawData) throw new Error("No data returned");

    const parsed: any[] = JSON.parse(rawData);
    
    // Map to ensure types align and add IDs
    return parsed.map((q, idx) => ({
      id: idx + 1,
      text: q.text,
      options: q.options,
      correctAnswerIndex: q.correctAnswerIndex,
      category: q.category as QuestionCategory || QuestionCategory.LOGICAL
    }));

  } catch (error) {
    console.error("Gemini Question Generation Failed:", error);
    return FALLBACK_QUESTIONS;
  }
};

// Define Schema for Analysis
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "A paragraph summarizing the user's cognitive performance." },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of cognitive strengths." },
    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of areas for improvement." },
    categoryScores: {
      type: Type.OBJECT,
      properties: {
        [QuestionCategory.LOGICAL]: { type: Type.NUMBER },
        [QuestionCategory.NUMERICAL]: { type: Type.NUMBER },
        [QuestionCategory.VERBAL]: { type: Type.NUMBER },
        [QuestionCategory.PATTERN]: { type: Type.NUMBER },
      },
      description: "Score from 0 to 100 for each category based on performance."
    }
  },
  required: ["summary", "strengths", "weaknesses", "categoryScores"]
};

export const analyzePerformance = async (
  questions: Question[],
  answers: Record<number, number>,
  timeTakenSeconds: number
): Promise<AnalysisResult> => {
  const client = getClient();
  
  // Calculate raw score first
  let rawScore = 0;
  let correctCount = 0;
  
  questions.forEach(q => {
    if (answers[q.id] === q.correctAnswerIndex) {
      rawScore += 1;
      correctCount++;
    }
  });

  // Simple IQ Calculation Formula (Approximation for demo purposes)
  // Base 80 + (correct/total * 60) + bonus for speed
  const accuracy = correctCount / questions.length;
  let speedBonus = 0;
  if (accuracy > 0.5 && timeTakenSeconds < questions.length * 30) {
    speedBonus = 10;
  }
  const iqScore = Math.round(80 + (accuracy * 60) + speedBonus);

  if (!client) {
    return {
      iqScore,
      summary: "Good effort! This is a simplified analysis as our AI brain is currently offline.",
      strengths: ["Determination", "Focus"],
      weaknesses: ["Availability of advanced metrics"],
      categoryScores: {
        [QuestionCategory.LOGICAL]: 70,
        [QuestionCategory.NUMERICAL]: 70,
        [QuestionCategory.VERBAL]: 70,
        [QuestionCategory.PATTERN]: 70,
      }
    };
  }

  try {
    const promptData = questions.map(q => ({
      category: q.category,
      correct: answers[q.id] === q.correctAnswerIndex
    }));

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze this IQ test performance. 
      User got ${correctCount} out of ${questions.length} correct.
      Time taken: ${timeTakenSeconds} seconds.
      Performance Data: ${JSON.stringify(promptData)}.
      
      Provide a psychological and cognitive analysis of their strengths and weaknesses.
      Return strictly JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      }
    });

    const data = JSON.parse(response.text);
    return {
      iqScore,
      ...data
    };

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return {
        iqScore,
        summary: "We calculated your score but could not generate the detailed AI report at this time.",
        strengths: ["Test Completion"],
        weaknesses: ["Network Connectivity"],
        categoryScores: {
            [QuestionCategory.LOGICAL]: 50,
            [QuestionCategory.NUMERICAL]: 50,
            [QuestionCategory.VERBAL]: 50,
            [QuestionCategory.PATTERN]: 50,
        }
    };
  }
};
