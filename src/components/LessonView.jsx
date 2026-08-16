import React from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Clock, 
  Zap, 
  CheckCircle2, 
  BookOpen, 
  Play,
  Share2
} from 'lucide-react';

export default function LessonView({ topicData, onStartQuiz, onBackToTopics }) {
  const { title, category, estimatedTime, xpReward, difficulty, lesson } = topicData;

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToTopics}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold transition-colors border border-slate-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Topics</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {difficulty || 'Intermediate'}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
            <Zap className="w-3.5 h-3.5 fill-amber-400" />
            <span>+{xpReward || 250} XP Reward</span>
          </span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">
        
        {/* Title & Metadata Header */}
        <div className="space-y-4 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-extrabold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>{category || 'College Module'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            {lesson.title || title}
          </h1>

          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium pt-2">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-500" />
              <span>{estimatedTime || '3 min read'}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>AI Generated & Verified</span>
            </div>
          </div>
        </div>

        {/* Summary Callout Box */}
        {lesson.summary && (
          <div className="bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/30 p-5 rounded-2xl space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Core Summary</span>
            </h4>
            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
              {lesson.summary}
            </p>
          </div>
        )}

        {/* Lesson Body Sections */}
        <div className="space-y-8 text-slate-300 leading-relaxed font-normal">
          {lesson.sections && lesson.sections.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-xl font-bold text-white tracking-tight">
                {section.heading}
              </h3>
              <p className="text-base text-slate-300 leading-relaxed font-normal bg-slate-950/40 p-4 rounded-2xl border border-slate-800/60">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Key Takeaways Box */}
        {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
          <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Key Takeaways for Quiz</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lesson.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Bottom Quiz Call To Action */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-base font-bold text-white">Ready to test your knowledge?</div>
            <div className="text-xs text-slate-400">Complete 5 quick multiple choice questions to claim XP</div>
          </div>

          <button
            onClick={onStartQuiz}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-white font-extrabold text-base shadow-xl shadow-teal-500/25 flex items-center justify-center gap-3 transition-all duration-200 transform hover:scale-105"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Start 5-Question Quiz (+250 XP)</span>
          </button>
        </div>

      </div>

    </div>
  );
}
