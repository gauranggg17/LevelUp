import React, { useEffect, useState } from 'react';
import { Sparkles, Brain, Cpu, Zap, Compass } from 'lucide-react';

const LOADING_TIPS = [
  "Connecting to Gemini LLM neural matrix...",
  "Generating short structured lesson sections...",
  "Synthesizing 5 multiple-choice questions & explanations...",
  "Preparing XP rewards and streak bonuses...",
  "Formatting college study guide module..."
];

export default function LoadingSkeleton({ topicTitle }) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex(prev => (prev + 1) % LOADING_TIPS.length);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-12">
      
      {/* Loading Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
        
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-purple-500/10 animate-pulse pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto shadow-xl animate-bounce">
            <Brain className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Generating Lesson & Quiz for <span className="text-indigo-300">"{topicTitle}"</span>
            </h2>
            <div className="text-sm font-semibold text-cyan-400 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin text-cyan-400" />
              <span>{LOADING_TIPS[tipIndex]}</span>
            </div>
          </div>
        </div>

        {/* Skeleton Shapes */}
        <div className="space-y-4 max-w-2xl mx-auto pt-6">
          <div className="h-6 bg-slate-800/80 rounded-xl w-3/4 mx-auto animate-pulse" />
          <div className="h-4 bg-slate-800/60 rounded-xl w-full mx-auto animate-pulse" />
          <div className="h-4 bg-slate-800/60 rounded-xl w-5/6 mx-auto animate-pulse" />
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="h-12 bg-slate-800/40 rounded-2xl animate-pulse" />
            <div className="h-12 bg-slate-800/40 rounded-2xl animate-pulse" />
          </div>
        </div>

      </div>

    </div>
  );
}
