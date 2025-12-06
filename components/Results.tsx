import React from 'react';
import { AnalysisResult } from '../types';
import { Button } from './Button';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Share2, RefreshCw, CheckCircle, BrainCircuit, TrendingUp, AlertTriangle, Circle } from 'lucide-react';

interface ResultsProps {
  analysis: AnalysisResult | null;
  onRetake: () => void;
}

export const Results: React.FC<ResultsProps> = ({ analysis, onRetake }) => {
  if (!analysis) return null;

  // Prepare data for the chart
  const chartData = Object.entries(analysis.categoryScores).map(([key, value]) => ({
    subject: key,
    A: value,
    fullMark: 100,
  }));

  const shareResult = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My IQ Test Result',
        text: `I just scored ${analysis.iqScore} on the CogniTest AI Assessment!`,
        url: window.location.href
      });
    } else {
      alert("Sharing is not supported on this browser context.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Assessment Complete</h1>
          <p className="text-slate-500">Here is your comprehensive cognitive breakdown</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Score Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
              <h2 className="text-lg font-semibold text-slate-500 uppercase tracking-wide mb-6">Estimated IQ Score</h2>
              <div className="relative inline-block">
                <div className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-700 to-purple-800">
                  {analysis.iqScore}
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                 <Button onClick={shareResult} variant="outline" fullWidth>
                    <Share2 size={18} className="mr-2" />
                    Share Result
                 </Button>
                 <Button onClick={onRetake} variant="ghost" fullWidth>
                    <RefreshCw size={18} className="mr-2" />
                    Retake Test
                 </Button>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
               <h3 className="font-semibold text-slate-900 flex items-center mb-4">
                  <BrainCircuit size={20} className="mr-2 text-blue-500" />
                  AI Summary
               </h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                 {analysis.summary}
               </p>
            </div>
          </div>

          {/* Analysis Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 h-[400px]">
              <h3 className="font-semibold text-slate-900 mb-4 text-center">Cognitive Profile</h3>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Performance"
                    dataKey="A"
                    stroke="#2563eb"
                    strokeWidth={3}
                    fill="#3b82f6"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
                <h4 className="flex items-center font-bold text-emerald-800 mb-4">
                  <TrendingUp size={20} className="mr-2" />
                  Key Strengths
                </h4>
                <ul className="space-y-3">
                  {analysis.strengths.map((s, i) => (
                    <li key={i} className="flex items-start text-emerald-900 text-sm">
                      <CheckCircle size={16} className="mr-2 mt-0.5 text-emerald-600 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="flex items-center font-bold text-amber-800 mb-4">
                  <AlertTriangle size={20} className="mr-2" />
                  Areas for Growth
                </h4>
                <ul className="space-y-3">
                  {analysis.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start text-amber-900 text-sm">
                      <Circle size={8} className="mr-3 mt-1.5 text-amber-500 fill-amber-500 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};