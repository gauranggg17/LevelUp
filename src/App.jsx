import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TopicSelector from './components/TopicSelector';
import LessonView from './components/LessonView';
import QuizEngine from './components/QuizEngine';
import QuizResults from './components/QuizResults';
import LeaderboardView from './components/LeaderboardView';
import BadgesModal from './components/BadgesModal';
import ApiKeyModal from './components/ApiKeyModal';
import LoadingSkeleton from './components/LoadingSkeleton';
import NotificationBanner from './components/NotificationBanner';

import { 
  getStoredUserData, 
  saveUserData, 
  getStoredApiKey, 
  saveStoredApiKey, 
  getStoredSoundSetting, 
  saveStoredSoundSetting, 
  calculateLevelFromXP,
  saveQuizHistory 
} from './services/storageService';
import { generateTopicLessonAndQuiz } from './services/llmService';
import { BADGES_LIST } from './data/badges';
import { playSound } from './services/soundService';

export default function App() {
  const [userState, setUserState] = useState(getStoredUserData);
  const [apiKey, setApiKey] = useState(getStoredApiKey);
  const [soundEnabled, setSoundEnabled] = useState(getStoredSoundSetting);

  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard', 'lesson', 'quiz', 'results', 'leaderboard'
  const [currentTopicTitle, setCurrentTopicTitle] = useState('');
  const [currentTopicData, setCurrentTopicData] = useState(null);
  const [isLoadingTopic, setIsLoadingTopic] = useState(false);
  const [loadingError, setLoadingError] = useState(null);

  const [quizResultData, setQuizResultData] = useState(null);
  const [lastXPEarned, setLastXPEarned] = useState(0);
  const [isPerfectScore, setIsPerfectScore] = useState(false);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState([]);

  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [notification, setNotification] = useState(null);

  // Save sound setting when changed
  useEffect(() => {
    saveStoredSoundSetting(soundEnabled);
  }, [soundEnabled]);

  // Handle selecting or entering a topic
  const handleSelectTopic = async (topicTitle) => {
    setCurrentTopicTitle(topicTitle);
    setIsLoadingTopic(true);
    setLoadingError(null);

    try {
      const result = await generateTopicLessonAndQuiz(topicTitle, apiKey);
      setCurrentTopicData(result.topic);
      setActiveView('lesson');
    } catch (err) {
      console.error('Error generating topic:', err);
      setLoadingError('Failed to generate topic content. Please try again or check your API key.');
    } finally {
      setIsLoadingTopic(false);
    }
  };

  // Handle Quiz Completion
  const handleCompleteQuiz = (results) => {
    const { score, total, userAnswers, topicTitle } = results;

    const baseXP = score * 50;
    const isPerfect = score === total;
    const bonusXP = isPerfect ? 50 : 0;
    const totalXPGained = baseXP + bonusXP;

    setLastXPEarned(totalXPGained);
    setIsPerfectScore(isPerfect);
    setQuizResultData(results);

    // Compute updated state
    const oldLevelData = calculateLevelFromXP(userState.xp);
    const newXP = userState.xp + totalXPGained;
    const newLevelData = calculateLevelFromXP(newXP);
    const newQuizzesCompleted = (userState.quizzesCompleted || 0) + 1;
    const newPerfectScores = (userState.perfectScores || 0) + (isPerfect ? 1 : 0);
    const newHighestScore = Math.max(userState.highestQuizScore || 0, score);
    const newStreak = (userState.streak || 0) + 1;

    const existingTopics = userState.topicsQuizzed || [];
    const updatedTopics = existingTopics.includes(topicTitle) 
      ? existingTopics 
      : [...existingTopics, topicTitle];

    // Build temporary updated state for badge evaluation
    const tempState = {
      ...userState,
      xp: newXP,
      level: newLevelData.level,
      quizzesCompleted: newQuizzesCompleted,
      perfectScores: newPerfectScores,
      highestQuizScore: newHighestScore,
      streak: newStreak,
      topicsQuizzed: updatedTopics,
      unlockedBadges: userState.unlockedBadges || []
    };

    // Check newly unlocked badges
    const currentUnlocked = new Set(userState.unlockedBadges || []);
    const newlyUnlocked = [];

    BADGES_LIST.forEach((badge) => {
      if (!currentUnlocked.has(badge.id) && badge.check(tempState)) {
        newlyUnlocked.push(badge);
        currentUnlocked.add(badge.id);
      }
    });

    const finalUnlockedArray = Array.from(currentUnlocked);
    const finalUpdatedUser = {
      ...tempState,
      unlockedBadges: finalUnlockedArray,
      lastQuizTimestamp: Date.now()
    };

    // Save persistence
    setUserState(finalUpdatedUser);
    saveUserData(finalUpdatedUser);

    saveQuizHistory({
      topicTitle,
      score,
      total,
      xpEarned: totalXPGained,
      date: new Date().toISOString()
    });

    setNewlyUnlockedBadges(newlyUnlocked);

    // Level up notification check
    if (newLevelData.level > oldLevelData.level) {
      playSound('levelup', soundEnabled);
      setNotification({
        type: 'levelup',
        message: `Advanced to Level ${newLevelData.level}!`,
        detail: `You earned the title "${newLevelData.currentLevelTitle}"`
      });
    } else if (newlyUnlocked.length > 0) {
      playSound('badge', soundEnabled);
      setNotification({
        type: 'badge',
        message: `Unlocked Badge: ${newlyUnlocked[0].title}!`,
        detail: newlyUnlocked[0].description
      });
    }

    setActiveView('results');
  };

  const handleSaveApiKey = (newKey) => {
    saveStoredApiKey(newKey);
    setApiKey(newKey);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar 
        userState={userState}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenApiKeyModal={() => setShowApiKeyModal(true)}
        onOpenBadgesModal={() => setShowBadgesModal(true)}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        hasApiKey={!!apiKey}
      />

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto pb-16">
        
        {/* Loading Screen */}
        {isLoadingTopic && (
          <LoadingSkeleton topicTitle={currentTopicTitle} />
        )}

        {/* Error Alert */}
        {loadingError && !isLoadingTopic && (
          <div className="max-w-2xl mx-auto my-8 p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-center space-y-4">
            <h3 className="text-lg font-bold text-rose-300">Topic Generation Error</h3>
            <p className="text-xs text-slate-300">{loadingError}</p>
            <button
              onClick={() => setActiveView('dashboard')}
              className="px-5 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-700"
            >
              Return to Dashboard
            </button>
          </div>
        )}

        {/* View Switcher */}
        {!isLoadingTopic && !loadingError && (
          <>
            {activeView === 'dashboard' && (
              <TopicSelector 
                onSelectTopic={handleSelectTopic}
                userState={userState}
                hasApiKey={!!apiKey}
              />
            )}

            {activeView === 'lesson' && currentTopicData && (
              <LessonView 
                topicData={currentTopicData}
                onStartQuiz={() => setActiveView('quiz')}
                onBackToTopics={() => setActiveView('dashboard')}
              />
            )}

            {activeView === 'quiz' && currentTopicData && (
              <QuizEngine 
                topicData={currentTopicData}
                onCompleteQuiz={handleCompleteQuiz}
                soundEnabled={soundEnabled}
              />
            )}

            {activeView === 'results' && quizResultData && (
              <QuizResults 
                quizResultData={quizResultData}
                xpEarned={lastXPEarned}
                isPerfect={isPerfectScore}
                newlyUnlockedBadges={newlyUnlockedBadges}
                onRetakeQuiz={() => setActiveView('quiz')}
                onNextTopic={() => setActiveView('dashboard')}
                onViewLeaderboard={() => setActiveView('leaderboard')}
                soundEnabled={soundEnabled}
              />
            )}

            {activeView === 'leaderboard' && (
              <LeaderboardView 
                userState={userState}
              />
            )}
          </>
        )}

      </main>

      {/* Modals & Toast Banners */}
      {showApiKeyModal && (
        <ApiKeyModal 
          onClose={() => setShowApiKeyModal(false)}
          onSaveKey={handleSaveApiKey}
          currentKey={apiKey}
        />
      )}

      {showBadgesModal && (
        <BadgesModal 
          userState={userState}
          onClose={() => setShowBadgesModal(false)}
        />
      )}

      <NotificationBanner 
        notification={notification}
        onClose={() => setNotification(null)}
      />

    </div>
  );
}
