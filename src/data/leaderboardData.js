export const MOCK_LEADERBOARD_USERS = [
  {
    id: 'user_1',
    name: 'Aarav Sharma',
    college: 'IIT Bombay',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    level: 7,
    xp: 2850,
    streak: 12,
    badgeCount: 6,
    isUser: false
  },
  {
    id: 'user_2',
    name: 'Sophia Patel',
    college: 'BITS Pilani',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    level: 6,
    xp: 2300,
    streak: 8,
    badgeCount: 5,
    isUser: false
  },
  {
    id: 'user_3',
    name: 'Rohan Verma',
    college: 'NIT Trichy',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    level: 5,
    xp: 1750,
    streak: 5,
    badgeCount: 4,
    isUser: false
  },
  {
    id: 'user_4',
    name: 'Ananya Gupta',
    college: 'DTU Delhi',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    level: 4,
    xp: 1400,
    streak: 4,
    badgeCount: 4,
    isUser: false
  },
  {
    id: 'user_5',
    name: 'Marcus Vance',
    college: 'MIT College of Eng.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    level: 3,
    xp: 950,
    streak: 3,
    badgeCount: 3,
    isUser: false
  },
  {
    id: 'user_6',
    name: 'Priya Sundaram',
    college: 'VIT Vellore',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    level: 2,
    xp: 620,
    streak: 2,
    badgeCount: 2,
    isUser: false
  },
  {
    id: 'user_7',
    name: 'Karan Mehra',
    college: 'SRM Institute',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    level: 2,
    xp: 410,
    streak: 1,
    badgeCount: 1,
    isUser: false
  }
];

export const calculateCombinedLeaderboard = (currentUser) => {
  const userEntry = {
    id: 'current_user',
    name: currentUser.username || 'You (Scholar)',
    college: currentUser.college || 'LevelUp University',
    avatar: currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    level: currentUser.level,
    xp: currentUser.xp,
    streak: currentUser.streak,
    badgeCount: currentUser.unlockedBadges ? currentUser.unlockedBadges.length : 0,
    isUser: true
  };

  const all = [...MOCK_LEADERBOARD_USERS, userEntry];
  all.sort((a, b) => b.xp - a.xp);

  return all.map((item, index) => ({
    ...item,
    rank: index + 1
  }));
};
