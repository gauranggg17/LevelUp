import React from 'react';
import { 
  Zap, 
  Flame, 
  Trophy, 
  BarChart2, 
  Volume2, 
  VolumeX, 
  Key, 
  Sparkles,
  BookOpen,
  UserCheck
} from 'lucide-react';
import { calculateLevelFromXP } from '../services/storageService';

export default function Navbar({ 
  userState, 
  activeView, 
  setActiveView, 
  onOpenApiKeyModal, 
  onOpenBadgesModal, 
  soundEnabled, 
  setSoundEnabled,
  hasApiKey 
}) {
  const levelData = calculateLevelFromXP(userState.xp);

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  LevelUp
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Gamified LLM Academy</p>
            </div>
          </div>

          {/* User Gamification Stats Center Pill */}
          <div className="hidden md:flex items-center gap-4 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/60 shadow-inner">
            
            {/* Level Badge */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 font-black text-sm flex items-center justify-center shadow">
                {levelData.level}
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  {levelData.currentLevelTitle}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full transition-all duration-500"
                      style={{ width: `${levelData.progressPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-amber-400">
                    {userState.xp} XP
                  </span>
                </div>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-700" />

            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 text-orange-400 font-bold text-sm px-2 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
              <span>{userState.streak} Streak</span>
            </div>

          </div>

          {/* Action Tools & Nav Items */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Navigation Tabs */}
            <button
              onClick={() => setActiveView('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                activeView === 'dashboard' || activeView === 'lesson' || activeView === 'quiz' || activeView === 'results'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Learn</span>
            </button>

            <button
              onClick={() => setActiveView('leaderboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                activeView === 'leaderboard'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span className="hidden sm:inline">Leaderboard</span>
            </button>

            {/* Badges Modal Trigger */}
            <button
              onClick={onOpenBadgesModal}
              className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors group"
              title="Achievement Badges"
            >
              <Trophy className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              {userState.unlockedBadges && userState.unlockedBadges.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center">
                  {userState.unlockedBadges.length}
                </span>
              )}
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
              title={soundEnabled ? "Mute Game Sound" : "Enable Game Sound"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {/* API Key Modal Button */}
            <button
              onClick={onOpenApiKeyModal}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                hasApiKey
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
              title="LLM API Key Settings"
            >
              <Key className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{hasApiKey ? 'LLM Connected' : 'API Key'}</span>
              <span className={`w-2 h-2 rounded-full ${hasApiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            </button>

          </div>

        </div>

        {/* Mobile View Stats Strip */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300">Lvl {levelData.level}</span>
            <span>{userState.xp} XP</span>
          </div>
          <div className="flex items-center gap-1 text-orange-400 font-bold">
            <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
            <span>{userState.streak} Streak</span>
          </div>
        </div>

      </div>
    </header>
  );
}
