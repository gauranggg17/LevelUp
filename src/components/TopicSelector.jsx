import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  Database, 
  Sun, 
  Code, 
  Terminal, 
  Clock, 
  Zap, 
  Trophy, 
  GraduationCap, 
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { PRESET_TOPICS } from '../data/presetTopics';

const ICON_MAP = {
  Database: Database,
  Sun: Sun,
  Code: Code,
  Terminal: Terminal
};

export default function TopicSelector({ onSelectTopic, userState, hasApiKey }) {
  const [customInput, setCustomInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Computer Science', 'Biology', 'Web Development', 'Programming'];

  const filteredPresets = selectedCategory === 'All' 
    ? PRESET_TOPICS 
    : PRESET_TOPICS.filter(t => t.category === selectedCategory);

  const handleSubmitCustom = (e) => {
    e.preventDefault();
    if (customInput.trim()) {
      onSelectTopic(customInput.trim());
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-6">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/20 p-8 sm:p-10 shadow-2xl shadow-indigo-950/50">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
            <span>Interactive Gamified Learning Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Select a Topic or Prompt LLM to <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">LevelUp</span> Your Knowledge
          </h1>

          <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed">
            Enter any college subject or choose a preset module below. Our LLM API will generate a concise lesson followed by a 5-question multiple choice quiz to test your mastery and earn XP.
          </p>

          {/* Custom Input Search Bar */}
          <form onSubmit={handleSubmitCustom} className="pt-2">
            <div className="relative flex items-center max-w-2xl">
              <Search className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Enter any topic e.g. DBMS Normalization, React Hooks, Photosynthesis..."
                className="w-full pl-12 pr-36 py-4 rounded-2xl bg-slate-900/90 border-2 border-slate-700 focus:border-indigo-500 text-white placeholder-slate-400 text-sm sm:text-base font-medium outline-none transition-all shadow-xl"
              />
              <button
                type="submit"
                disabled={!customInput.trim()}
                className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all"
              >
                <span>Generate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {!hasApiKey && (
              <p className="mt-2 text-xs text-amber-400/90 font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Running in standard mode with high-quality fallback generator. Add Gemini key anytime in header.</span>
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 shadow-lg">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{userState.xp}</div>
            <div className="text-xs text-slate-400 font-medium">Total XP Earned</div>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 shadow-lg">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">Level {userState.level}</div>
            <div className="text-xs text-slate-400 font-medium">Scholar Status</div>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 shadow-lg">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{userState.quizzesCompleted}</div>
            <div className="text-xs text-slate-400 font-medium">Quizzes Completed</div>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 shadow-lg">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{userState.unlockedBadges ? userState.unlockedBadges.length : 0} / 8</div>
            <div className="text-xs text-slate-400 font-medium">Badges Unlocked</div>
          </div>
        </div>
      </div>

      {/* Preset Topics Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-400" />
              <span>Explore Featured Topics</span>
            </h2>
            <p className="text-sm text-slate-400">Pick an instant module or generate custom content</p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPresets.map((topic) => {
            const IconComp = ICON_MAP[topic.icon] || BookOpen;

            return (
              <div
                key={topic.id}
                onClick={() => onSelectTopic(topic.title)}
                className="group relative bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/40 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${topic.color} text-white shadow-md`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                      <span>+{topic.xpReward} XP</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                      {topic.category}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mt-1">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{topic.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-1 text-indigo-400 font-bold group-hover:translate-x-1 transition-transform">
                    <span>Start Module</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
