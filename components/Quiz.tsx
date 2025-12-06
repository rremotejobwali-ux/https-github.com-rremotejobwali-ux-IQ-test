import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { Button } from './Button';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';

interface QuizProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<number, number>;
  onAnswer: (questionId: number, optionIndex: number) => void;
  onNext: () => void;
  onSubmit: () => void;
}

export const Quiz: React.FC<QuizProps> = ({
  questions,
  currentQuestionIndex,
  answers,
  onAnswer,
  onNext,
  onSubmit
}) => {
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(p => p + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentQuestion) return null;

  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnsweredCurrent = answers[currentQuestion.id] !== undefined;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header / Top Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <div className="flex items-center text-slate-600 font-mono text-sm bg-slate-100 px-3 py-1 rounded-full">
              <Clock size={14} className="mr-2" />
              {formatTime(timeLeft)}
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-3xl mx-auto w-full px-4 py-8">
        <div className="space-y-8">
          
          {/* Question Text */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="mb-4">
               <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wide">
                 {currentQuestion.category}
               </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 leading-relaxed">
              {currentQuestion.text}
            </h2>
          </div>

          {/* Options */}
          <div className="grid gap-4">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => onAnswer(currentQuestion.id, idx)}
                  className={`
                    relative flex items-center p-6 rounded-xl border-2 transition-all duration-200 text-left group
                    ${isSelected 
                      ? 'border-blue-600 bg-blue-50/50 shadow-sm' 
                      : 'border-white bg-white hover:border-slate-300 shadow-sm hover:shadow-md'
                    }
                  `}
                >
                  <div className={`
                    w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0 transition-colors
                    ${isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-transparent group-hover:border-slate-400'}
                  `}>
                    {isSelected && <CheckCircle2 size={14} />}
                  </div>
                  <span className={`text-lg ${isSelected ? 'font-semibold text-blue-900' : 'text-slate-700'}`}>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </main>

      {/* Sticky Bottom Bar for Mobile primarily, but works on desktop too */}
      <div className="bg-white border-t border-slate-200 p-4 sticky bottom-0 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto flex justify-end">
          {isLastQuestion ? (
            <Button 
              onClick={onSubmit} 
              disabled={!hasAnsweredCurrent}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Finish Assessment
            </Button>
          ) : (
             <Button 
              onClick={onNext} 
              disabled={!hasAnsweredCurrent}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto group"
            >
              Next Question
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};