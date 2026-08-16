import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  HelpCircle, 
  Zap, 
  Award, 
  Sparkles,
  Flame,
  Volume2
} from 'lucide-react';
import { playSound } from '../services/soundService';

export default function QuizEngine({ 
  topicData, 
  onCompleteQuiz, 
  soundEnabled 
}) {
  const { quiz, title } = topicData;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [questionStreak, setQuestionStreak] = useState(0);

  const currentQuestion = quiz[currentIndex];
  const totalQuestions = quiz.length;

  const handleSelectOption = (idx) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setIsSubmitted(true);

    if (isCorrect) {
      setScore(prev => prev + 1);
      setQuestionStreak(prev => prev + 1);
      playSound('correct', soundEnabled);
    } else {
      setQuestionStreak(0);
      playSound('incorrect', soundEnabled);
    }

    const answerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.question,
      options: currentQuestion.options,
      userAnswer: selectedOption,
      correctAnswer: currentQuestion.correctIndex,
      explanation: currentQuestion.explanation,
      isCorrect
    };

    setUserAnswers(prev => [...prev, answerRecord]);
  };

  const handleNextQuestion = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Quiz complete! Calculate total results
      const finalScore = score + (selectedOption === currentQuestion.correctIndex ? 1 : 0);
      onCompleteQuiz({
        score: finalScore,
        total: totalQuestions,
        userAnswers: [...userAnswers],
        topicTitle: title
      });
    }
  };

  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6 select-none">
      
      {/* Quiz Progress & Header Pill */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 font-extrabold flex items-center justify-center border border-indigo-500/30">
            Q{currentIndex + 1}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {title} Quiz
            </div>
            <div className="text-sm font-black text-white">
              Question {currentIndex + 1} of {totalQuestions}
            </div>
          </div>
        </div>

        {/* Question Streak Multiplier */}
        {questionStreak > 1 && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 font-bold text-xs animate-bounce">
            <Flame className="w-3.5 h-3.5 fill-orange-500" />
            <span>{questionStreak}x Streak Bonus!</span>
          </div>
        )}

        <div className="text-right">
          <div className="text-xs font-semibold text-slate-400">Current Score</div>
          <div className="text-base font-extrabold text-amber-400 flex items-center gap-1">
            <Zap className="w-4 h-4 fill-amber-400" />
            <span>{score * 50} XP</span>
          </div>
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Question Box */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        
        {/* Question Text */}
        <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
          {currentQuestion.question}
        </h2>

        {/* Options List */}
        <div className="space-y-3">
          {currentQuestion.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;

            let optionStyle = "bg-slate-950/60 border-slate-800 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700";

            if (isSubmitted) {
              if (isCorrect) {
                optionStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-200 shadow-md shadow-emerald-500/10";
              } else if (isSelected && !isCorrect) {
                optionStyle = "bg-rose-500/20 border-rose-500 text-rose-200";
              } else {
                optionStyle = "bg-slate-950/40 border-slate-800 text-slate-500 opacity-60";
              }
            } else if (isSelected) {
              optionStyle = "bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-600/20";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 rounded-2xl border-2 font-medium text-sm sm:text-base transition-all duration-200 flex items-center justify-between gap-4 ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 border ${
                    isSelected ? 'bg-indigo-500 text-white border-indigo-400' : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{optionText}</span>
                </div>

                {/* Answer Status Icons */}
                {isSubmitted && (
                  <div>
                    {isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />}
                    {isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-400 shrink-0" />}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Card (Appears after submission) */}
        {isSubmitted && (
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl space-y-2 animate-fadeIn">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Explanation & Key Learning</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Actions Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400 font-medium">
            {!isSubmitted ? "Select an option and click Submit" : "Review explanation and click Next"}
          </div>

          {!isSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedOption === null}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <span>Submit Answer</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 transform hover:scale-105"
            >
              <span>{currentIndex < totalQuestions - 1 ? 'Next Question' : 'Claim Results & XP'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
