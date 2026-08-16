import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Zap, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  BarChart2
} from 'lucide-react';
import { playSound } from '../services/soundService';

export default function QuizResults({ 
  quizResultData, 
  xpEarned, 
  isPerfect, 
  newlyUnlockedBadges = [], 
  onRetakeQuiz, 
  onNextTopic, 
  onViewLeaderboard,
  soundEnabled 
}) {
  const { score, total, userAnswers, topicTitle } = quizResultData;
  const accuracyPercent = Math.round((score / total) * 100);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    // Trigger confetti victory effect
    confetti({
      particleCount: score === total ? 120 : 60,
      spread: 80,
      origin: { y: 0.6 }
    });

    if (score === total || newlyUnlockedBadges.length > 0) {
      playSound('levelup', soundEnabled);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      
      {/* Victory / Score Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 border border-indigo-500/30 p-8 sm:p-10 text-center space-y-6 shadow-2xl">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-extrabold uppercase tracking-widest border border-indigo-500/30">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Quiz Completed</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {accuracyPercent >= 80 ? 'Outstanding Job!' : accuracyPercent >= 60 ? 'Great Effort!' : 'Keep Practicing!'}
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            You completed the quiz on <span className="text-indigo-300 font-bold">{topicTitle}</span>
          </p>
        </div>

        {/* Score & XP Floating Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2">
          
          <div className="w-32 h-32 rounded-3xl bg-slate-950/80 border-2 border-indigo-500/40 flex flex-col items-center justify-center p-4 shadow-xl">
            <span className="text-4xl font-black text-white">{score}/{total}</span>
            <span className="text-xs font-extrabold text-emerald-400 mt-1">{accuracyPercent}% Accuracy</span>
          </div>

          <div className="w-48 p-4 rounded-3xl bg-amber-500/10 border-2 border-amber-500/30 flex flex-col items-center justify-center space-y-1 shadow-xl">
            <span className="text-xs text-amber-300 font-bold uppercase tracking-wider">XP Earned</span>
            <div className="flex items-center gap-1.5 text-3xl font-black text-amber-400 animate-pulse">
              <Zap className="w-7 h-7 fill-amber-400" />
              <span>+{xpEarned} XP</span>
            </div>
            {isPerfect && (
              <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                +50 Perfect Bonus
              </span>
            )}
          </div>

        </div>

        {/* Newly Unlocked Badges Toast Banner */}
        {newlyUnlockedBadges.length > 0 && (
          <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border border-amber-500/40 p-4 rounded-2xl space-y-2 animate-bounce">
            <div className="flex items-center justify-center gap-2 text-amber-300 font-black text-sm uppercase tracking-wider">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>New Achievement Unlocked!</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {newlyUnlockedBadges.map(badge => (
                <span key={badge.id} className="px-3 py-1 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md">
                  🏆 {badge.title} (+{badge.reqText})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onNextTopic}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Next Topic</span>
          </button>

          <button
            onClick={onRetakeQuiz}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 flex items-center justify-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4 text-slate-400" />
            <span>Retake Quiz</span>
          </button>

          <button
            onClick={onViewLeaderboard}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 flex items-center justify-center gap-2 transition-all"
          >
            <BarChart2 className="w-4 h-4 text-cyan-400" />
            <span>Leaderboard</span>
          </button>
        </div>

      </div>

      {/* Accordion Review Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
        <button
          onClick={() => setShowReview(!showReview)}
          className="w-full flex items-center justify-between font-bold text-white text-base py-2 hover:text-indigo-300 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span>Detailed Question Review ({score}/{total} Correct)</span>
          </div>
          {showReview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showReview && (
          <div className="space-y-4 pt-4 border-t border-slate-800">
            {userAnswers.map((item, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-2xl border ${
                  item.isCorrect 
                    ? 'bg-emerald-950/20 border-emerald-500/30' 
                    : 'bg-rose-950/20 border-rose-500/30'
                } space-y-3`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-bold text-sm text-white">
                    {idx + 1}. {item.questionText}
                  </div>
                  <div>
                    {item.isCorrect ? (
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 text-xs font-bold flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" /> Incorrect
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-xs space-y-1.5 font-medium">
                  <div className="text-slate-300">
                    <span className="text-slate-400 font-semibold">Your choice: </span>
                    <span className={item.isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 line-through'}>
                      {item.options[item.userAnswer]}
                    </span>
                  </div>
                  {!item.isCorrect && (
                    <div className="text-emerald-400 font-bold">
                      <span className="text-slate-400 font-semibold">Correct answer: </span>
                      <span>{item.options[item.correctAnswer]}</span>
                    </div>
                  )}
                </div>

                <div className="text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <span className="font-bold text-indigo-300">Explanation: </span>
                  <span>{item.explanation}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
