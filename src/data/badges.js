export const BADGES_LIST = [
  {
    id: 'first_step',
    title: 'First Step',
    description: 'Complete your first quiz on LevelUp',
    icon: 'Footprints',
    color: 'from-amber-400 to-orange-500',
    borderColor: 'border-amber-400',
    category: 'Quiz',
    reqText: '1 Quiz Completed',
    check: (userState) => userState.quizzesCompleted >= 1
  },
  {
    id: 'quiz_master',
    title: 'Quiz Master',
    description: 'Complete 5 quizzes successfully',
    icon: 'Trophy',
    color: 'from-yellow-400 to-amber-600',
    borderColor: 'border-yellow-400',
    category: 'Quiz',
    reqText: '5 Quizzes Completed',
    check: (userState) => userState.quizzesCompleted >= 5
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Score 5/5 on any quiz',
    icon: 'Sparkles',
    color: 'from-emerald-400 to-teal-500',
    borderColor: 'border-emerald-400',
    category: 'Accuracy',
    reqText: '1 Perfect Quiz Score',
    check: (userState) => userState.perfectScores >= 1
  },
  {
    id: 'streak_fire',
    title: 'On Fire',
    description: 'Reach a streak of 3 quizzes',
    icon: 'Flame',
    color: 'from-red-500 to-orange-600',
    borderColor: 'border-red-500',
    category: 'Streak',
    reqText: '3 Quiz Streak',
    check: (userState) => userState.streak >= 3
  },
  {
    id: 'topic_explorer',
    title: 'Knowledge Hunter',
    description: 'Explore and quiz on 3 different topics',
    icon: 'Compass',
    color: 'from-cyan-400 to-blue-600',
    borderColor: 'border-cyan-400',
    category: 'Exploration',
    reqText: '3 Topics Quizzed',
    check: (userState) => (userState.topicsQuizzed ? userState.topicsQuizzed.length : 0) >= 3
  },
  {
    id: 'xp_warrior',
    title: 'XP Warrior',
    description: 'Earn a total of 500 XP',
    icon: 'Zap',
    color: 'from-purple-400 to-indigo-600',
    borderColor: 'border-purple-400',
    category: 'XP',
    reqText: '500 Total XP',
    check: (userState) => userState.xp >= 500
  },
  {
    id: 'level_scholar',
    title: 'Scholar Status',
    description: 'Reach Level 3',
    icon: 'GraduationCap',
    color: 'from-pink-400 to-rose-600',
    borderColor: 'border-pink-400',
    category: 'Level',
    reqText: 'Reach Level 3',
    check: (userState) => userState.level >= 3
  },
  {
    id: 'speed_runner',
    title: 'Speed Demon',
    description: 'Complete a quiz with a total score of 4 or higher',
    icon: 'ZapFast',
    color: 'from-violet-400 to-fuchsia-600',
    borderColor: 'border-violet-400',
    category: 'Special',
    reqText: 'Score 4+ on Quiz',
    check: (userState) => userState.highestQuizScore >= 4
  }
];
