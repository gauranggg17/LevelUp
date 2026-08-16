const STORAGE_KEYS = {
  USER_DATA: 'levelup_user_data',
  API_KEY: 'levelup_api_key',
  SOUND: 'levelup_sound_enabled',
  QUIZ_HISTORY: 'levelup_quiz_history'
};

const DEFAULT_USER_DATA = {
  xp: 150,
  level: 1,
  streak: 1,
  quizzesCompleted: 0,
  perfectScores: 0,
  highestQuizScore: 0,
  topicsQuizzed: [],
  unlockedBadges: [],
  username: 'Alex College Scholar',
  college: 'LevelUp Institute of Tech',
  lastQuizTimestamp: null
};

export const getStoredUserData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!raw) return DEFAULT_USER_DATA;
    return { ...DEFAULT_USER_DATA, ...JSON.parse(raw) };
  } catch (err) {
    console.error('Error loading user data from localStorage', err);
    return DEFAULT_USER_DATA;
  }
};

export const saveUserData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving user data to localStorage', err);
  }
};

export const getStoredApiKey = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.API_KEY) || import.meta.env.VITE_GEMINI_API_KEY || '';
  } catch (err) {
    return import.meta.env.VITE_GEMINI_API_KEY || '';
  }
};

export const saveStoredApiKey = (key) => {
  try {
    if (key) {
      localStorage.setItem(STORAGE_KEYS.API_KEY, key.trim());
    } else {
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
    }
  } catch (err) {
    console.error('Error saving API key to localStorage', err);
  }
};

export const getStoredSoundSetting = () => {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.SOUND);
    return val !== null ? JSON.parse(val) : true;
  } catch (err) {
    return true;
  }
};

export const saveStoredSoundSetting = (enabled) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SOUND, JSON.stringify(enabled));
  } catch (err) {
    console.error('Error saving sound setting', err);
  }
};

export const getStoredQuizHistory = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
};

export const saveQuizHistory = (entry) => {
  try {
    const current = getStoredQuizHistory();
    const updated = [entry, ...current].slice(0, 20); // Keep last 20
    localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving quiz history', err);
  }
};

// XP to level calculation: Level N requires N * 250 XP
export const calculateLevelFromXP = (xp) => {
  let level = 1;
  let requiredXP = 250;
  let cumulative = 0;

  while (xp >= cumulative + requiredXP) {
    cumulative += requiredXP;
    level++;
    requiredXP = level * 250;
  }

  const xpInCurrentLevel = xp - cumulative;
  const xpNeededForNextLevel = requiredXP;
  const progressPercent = Math.min(Math.floor((xpInCurrentLevel / xpNeededForNextLevel) * 100), 100);

  return {
    level,
    xpInCurrentLevel,
    xpNeededForNextLevel,
    progressPercent,
    currentLevelTitle: getLevelTitle(level)
  };
};

const getLevelTitle = (lvl) => {
  if (lvl === 1) return 'Novice Explorer';
  if (lvl === 2) return 'Junior Scholar';
  if (lvl === 3) return 'Academic Adept';
  if (lvl === 4) return 'Master Researcher';
  if (lvl === 5) return 'Domain Expert';
  if (lvl >= 6 && lvl < 10) return 'Grand Academician';
  return 'Legendary Polymath';
};
