import React from 'react';
import { 
  X, 
  Trophy, 
  Sparkles, 
  Lock, 
  CheckCircle2, 
  Zap, 
  Flame, 
  Footprints, 
  GraduationCap, 
  Compass 
} from 'lucide-react';
import { BADGES_LIST } from '../data/badges';

const ICON_MAP = {
  Footprints: Footprints,
  Trophy: Trophy,
  Sparkles: Sparkles,
  Flame: Flame,
  Compass: Compass,
  Zap: Zap,
  GraduationCap: GraduationCap,
  ZapFast: Zap
};

export default function BadgesModal({ userState, onClose }) {
  const unlockedSet = new Set(userState.unlockedBadges || []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                Achievement Showcase
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                {unlockedSet.size} of {BADGES_LIST.length} Badges Unlocked
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid Container */}
        <div className="overflow-y-auto pr-1 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BADGES_LIST.map((badge) => {
              const isUnlocked = unlockedSet.has(badge.id);
              const IconComp = ICON_MAP[badge.icon] || Trophy;

              return (
                <div
                  key={badge.id}
                  className={`p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                    isUnlocked
                      ? 'bg-slate-950/90 border-amber-500/40 shadow-lg shadow-amber-500/5'
                      : 'bg-slate-950/40 border-slate-800/80 opacity-60'
                  }`}
                >
                  {/* Badge Icon Bubble */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-md ${
                      isUnlocked
                        ? `bg-gradient-to-tr ${badge.color}`
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isUnlocked ? <IconComp className="w-6 h-6" /> : <Lock className="w-5 h-5 text-slate-500" />}
                  </div>

                  {/* Badge Text Details */}
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        {badge.title}
                      </span>
                      {isUnlocked ? (
                        <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Unlocked
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase font-bold text-slate-500">
                          Locked
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-normal">
                      {badge.description}
                    </p>

                    <div className="pt-2 text-[11px] font-semibold text-indigo-300">
                      Requirement: {badge.reqText}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
          >
            Close Showcase
          </button>
        </div>

      </div>

    </div>
  );
}
