import React from 'react';
import { 
  Trophy, 
  Flame, 
  Zap, 
  Award, 
  User, 
  Sparkles, 
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { calculateCombinedLeaderboard } from '../data/leaderboardData';

export default function LeaderboardView({ userState }) {
  const leaderboard = calculateCombinedLeaderboard(userState);

  const userRankEntry = leaderboard.find(item => item.isUser);
  const nextRankPeer = userRankEntry && userRankEntry.rank > 1 
    ? leaderboard.find(item => item.rank === userRankEntry.rank - 1)
    : null;

  const xpDifference = nextRankPeer ? nextRankPeer.xp - userState.xp : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Global Academic League</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Leaderboard & Rankings
            </h1>
            <p className="text-sm text-slate-400">
              Compete with fellow college scholars and climb the leaderboard as you earn XP.
            </p>
          </div>

          <div className="hidden sm:flex flex-col items-end bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
            <span className="text-xs text-slate-400 font-semibold">Your Current Rank</span>
            <div className="text-3xl font-black text-amber-400 flex items-center gap-1">
              <span>#{userRankEntry ? userRankEntry.rank : '-'}</span>
            </div>
          </div>
        </div>

        {/* User Rank Motivation Strip */}
        {nextRankPeer && (
          <div className="bg-indigo-500/10 border border-indigo-500/20 p-3.5 rounded-2xl flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-indigo-300 font-semibold">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span>Earn <strong className="text-amber-400">{xpDifference + 10} XP</strong> more to overtake {nextRankPeer.name}!</span>
            </div>
            <span className="text-slate-400 text-xs hidden md:inline">Quiz bonus: +50 XP per correct answer</span>
          </div>
        )}
      </div>

      {/* Leaderboard Table Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="text-sm font-extrabold text-white uppercase tracking-wider">
            Top College Scholars
          </div>
          <div className="text-xs text-slate-400">
            Realtime XP Updates
          </div>
        </div>

        <div className="divide-y divide-slate-800/60">
          {leaderboard.map((entry) => {
            const isTop1 = entry.rank === 1;
            const isTop2 = entry.rank === 2;
            const isTop3 = entry.rank === 3;

            return (
              <div
                key={entry.id}
                className={`p-4 sm:px-6 flex items-center justify-between gap-4 transition-colors ${
                  entry.isUser
                    ? 'bg-gradient-to-r from-indigo-950/80 via-indigo-900/40 to-slate-900 border-l-4 border-l-amber-400 font-bold'
                    : 'hover:bg-slate-800/40'
                }`}
              >
                {/* Rank & User Info */}
                <div className="flex items-center gap-4">
                  {/* Rank Badge */}
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0">
                    {isTop1 ? (
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 shadow-md shadow-amber-400/30 flex items-center justify-center">
                        🥇 1
                      </span>
                    ) : isTop2 ? (
                      <span className="w-8 h-8 rounded-xl bg-slate-300 text-slate-950 shadow-md flex items-center justify-center">
                        🥈 2
                      </span>
                    ) : isTop3 ? (
                      <span className="w-8 h-8 rounded-xl bg-amber-700 text-amber-100 shadow-md flex items-center justify-center">
                        🥉 3
                      </span>
                    ) : (
                      <span className="text-slate-400">#{entry.rank}</span>
                    )}
                  </div>

                  {/* Avatar */}
                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-700 shadow"
                  />

                  {/* Name & College */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm sm:text-base font-bold ${entry.isUser ? 'text-amber-300' : 'text-white'}`}>
                        {entry.name}
                      </span>
                      {entry.isUser && (
                        <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 font-medium">
                      {entry.college}
                    </div>
                  </div>
                </div>

                {/* Level, Streak, XP */}
                <div className="flex items-center gap-4 sm:gap-6 text-right">
                  
                  <div className="hidden sm:block">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Level</span>
                    <span className="text-xs font-extrabold text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                      Lvl {entry.level}
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-1 text-orange-400 text-xs font-bold">
                    <Flame className="w-4 h-4 fill-orange-500" />
                    <span>{entry.streak}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block sm:hidden">XP</span>
                    <div className="text-base sm:text-lg font-black text-amber-400 flex items-center justify-end gap-1">
                      <Zap className="w-4 h-4 fill-amber-400" />
                      <span>{entry.xp}</span>
                    </div>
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
