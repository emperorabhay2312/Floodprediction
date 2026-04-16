import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Brain, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const AIInsights: React.FC = () => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "You are an expert hydrologist and machine learning researcher. Explain why LSTM networks are superior to traditional statistical models like ARIMA for flood demand prediction. Keep it academic and professional for a university project. Provide 3 key points.",
      });
      setInsight(response.text || 'No insight generated.');
    } catch (error) {
      console.error('Gemini Error:', error);
      setInsight('Failed to generate AI insights. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-theme-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Brain className="w-6 h-6 text-theme-primary" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-theme-text-main">AI Model Analysis</h3>
        </div>
        <button
          onClick={generateInsight}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-theme-primary hover:bg-blue-700 disabled:bg-slate-200 text-white rounded-lg transition-all text-sm font-bold shadow-sm"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Analyze Architecture
        </button>
      </div>

      {insight ? (
        <div className="prose prose-slate max-w-none">
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 whitespace-pre-wrap text-theme-text-muted text-sm leading-relaxed">
            {insight}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-theme-text-label border-2 border-dashed border-slate-100 rounded-lg bg-slate-50/50">
          <Sparkles className="w-8 h-8 mb-2 opacity-20" />
          <p className="text-sm font-medium">Click to generate technical insights using Gemini AI</p>
        </div>
      )}
    </div>
  );
};
