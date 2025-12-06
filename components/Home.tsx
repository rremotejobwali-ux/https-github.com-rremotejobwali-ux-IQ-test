import React from 'react';
import { Button } from './Button';
import { Brain, Activity, Clock, Award } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
  isLoading: boolean;
}

export const Home: React.FC<HomeProps> = ({ onStart, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-slate-50">
      <div className="max-w-4xl w-full text-center space-y-8">
        
        {/* Hero Section */}
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
            <Brain size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Advanced IQ Assessment
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Test your logical reasoning, numerical ability, and verbal intelligence with our AI-generated adaptive cognitive test.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 py-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <Activity className="w-10 h-10 text-emerald-500 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Dynamic Questions</h3>
            <p className="text-slate-500">
              Powered by Google Gemini, every test session is unique and tailored to challenge your cognitive limits.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <Clock className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Timed Assessment</h3>
            <p className="text-slate-500">
              Measure not just accuracy but processing speed to get a more comprehensive IQ score calculation.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <Award className="w-10 h-10 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Detailed Analysis</h3>
            <p className="text-slate-500">
              Receive a breakdown of your strengths and weaknesses with actionable feedback for improvement.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center space-y-4">
          <Button 
            onClick={onStart} 
            size="lg" 
            disabled={isLoading}
            className="px-12 shadow-blue-200 shadow-xl"
          >
            {isLoading ? 'Preparing Assessment...' : 'Start Assessment'}
          </Button>
          <p className="text-sm text-slate-400">
            Takes approximately 10 minutes • Instant Results
          </p>
        </div>
      </div>
    </div>
  );
};