import React, { useEffect } from 'react';
import { Sparkles, Trophy, Flame, Zap, X } from 'lucide-react';

export default function NotificationBanner({ notification, onClose }) {
  if (!notification) return null;

  const { type, message, detail } = notification;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [notification]);

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full bg-slate-900 border-2 border-indigo-500/50 rounded-2xl p-4 shadow-2xl shadow-indigo-950/80 flex items-start justify-between gap-3 animate-slideUp">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
          {type === 'levelup' ? <Zap className="w-6 h-6 fill-amber-400" /> : <Trophy className="w-6 h-6" />}
        </div>
        <div className="space-y-1">
          <div className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{type === 'levelup' ? 'LEVEL UP!' : 'ACHIEVEMENT UNLOCKED'}</span>
          </div>
          <div className="text-sm font-bold text-white">
            {message}
          </div>
          {detail && (
            <p className="text-xs text-slate-300 font-medium">
              {detail}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={onClose}
        className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
