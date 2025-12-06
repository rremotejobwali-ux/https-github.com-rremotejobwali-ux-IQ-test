import React, { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { Question, QuizState, AnalysisResult } from './types';
import { generateQuestions, analyzePerformance } from './services/geminiService';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [view, setView] = useState<'home' | 'quiz' | 'analyzing' | 'results'>('home');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [startTime, setStartTime] = useState<number>(0);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  // Pre-load questions when component mounts to make start instant, 
  // or fetch on button click. Let's fetch on click to ensure fresh data.
  
  const handleStartTest = async () => {
    setIsLoadingQuestions(true);
    try {
      const q = await generateQuestions();
      setQuestions(q);
      setStartTime(Date.now());
      setAnswers({});
      setCurrentQuestionIdx(0);
      setView('quiz');
    } catch (e) {
      console.error(e);
      alert("Failed to initialize test. Please try again.");
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = async () => {
    setView('analyzing');
    const endTime = Date.now();
    const timeTakenSeconds = Math.round((endTime - startTime) / 1000);
    
    // Analyze results
    const result = await analyzePerformance(questions, answers, timeTakenSeconds);
    setAnalysis(result);
    setView('results');
    window.scrollTo(0, 0);
  };

  const handleRetake = () => {
    setQuestions([]);
    setAnalysis(null);
    setView('home');
    setAnswers({});
  };

  if (view === 'analyzing') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 space-y-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <h2 className="text-xl font-semibold text-slate-700">Analyzing Cognitive Profile...</h2>
        <p className="text-slate-500">Our AI is evaluating your responses against standard models.</p>
      </div>
    );
  }

  return (
    <>
      {view === 'home' && (
        <Home onStart={handleStartTest} isLoading={isLoadingQuestions} />
      )}
      
      {view === 'quiz' && (
        <Quiz 
          questions={questions}
          currentQuestionIndex={currentQuestionIdx}
          answers={answers}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onSubmit={handleSubmit}
        />
      )}

      {view === 'results' && (
        <Results 
          analysis={analysis}
          onRetake={handleRetake}
        />
      )}
    </>
  );
}