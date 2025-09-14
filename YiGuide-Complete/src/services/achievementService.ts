// Achievement service for managing user achievements in localStorage

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  requirement: string;
}

export interface UserAchievement {
  id: string;
  unlockedAt: string;
  timestamp: number;
}

const STORAGE_KEY = 'yiguide_achievements';
const STATS_KEY = 'yiguide_stats';

/**
 * Get all available achievements
 */
export const getAllAchievements = async (): Promise<Achievement[]> => {
  try {
    const response = await fetch('/src/data/achievements.json');
    return await response.json();
  } catch (error) {
    console.error('Error loading achievements:', error);
    return [];
  }
};

/**
 * Get user's unlocked achievements
 */
export const getUnlockedAchievements = (): UserAchievement[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading unlocked achievements:', error);
    return [];
  }
};

/**
 * Check if achievement is unlocked
 */
export const isAchievementUnlocked = (achievementId: string): boolean => {
  const unlocked = getUnlockedAchievements();
  return unlocked.some(achievement => achievement.id === achievementId);
};

/**
 * Unlock an achievement
 */
export const unlockAchievement = (achievementId: string): boolean => {
  if (isAchievementUnlocked(achievementId)) {
    return false; // Already unlocked
  }

  const unlocked = getUnlockedAchievements();
  const newAchievement: UserAchievement = {
    id: achievementId,
    unlockedAt: new Date().toISOString(),
    timestamp: Date.now()
  };

  unlocked.push(newAchievement);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(unlocked));
  return true;
};

/**
 * Get user statistics for achievement tracking
 */
export const getUserStats = () => {
  try {
    const stored = localStorage.getItem(STATS_KEY);
    return stored ? JSON.parse(stored) : {
      journalEntries: 0,
      quizzesCompleted: 0,
      hexagramsViewed: [],
      lastJournalDate: null,
      journalStreak: 0
    };
  } catch (error) {
    console.error('Error loading user stats:', error);
    return {
      journalEntries: 0,
      quizzesCompleted: 0,
      hexagramsViewed: [],
      lastJournalDate: null,
      journalStreak: 0
    };
  }
};

/**
 * Update user statistics
 */
export const updateUserStats = (updates: any) => {
  const currentStats = getUserStats();
  const newStats = { ...currentStats, ...updates };
  localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
  return newStats;
};

/**
 * Track journal entry and check achievements
 */
export const trackJournalEntry = () => {
  const stats = getUserStats();
  const today = new Date().toISOString().split('T')[0];
  
  // Update journal count
  const newJournalCount = stats.journalEntries + 1;
  
  // Calculate streak
  let newStreak = stats.journalStreak;
  if (stats.lastJournalDate) {
    const lastDate = new Date(stats.lastJournalDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 1) {
      newStreak += 1;
    } else if (daysDiff > 1) {
      newStreak = 1;
    }
  } else {
    newStreak = 1;
  }

  updateUserStats({
    journalEntries: newJournalCount,
    lastJournalDate: today,
    journalStreak: newStreak
  });

  // Check achievements
  const newlyUnlocked = [];
  
  if (newJournalCount === 1) {
    if (unlockAchievement('beginner_seal')) {
      newlyUnlocked.push('beginner_seal');
    }
  }
  
  if (newStreak >= 7) {
    if (unlockAchievement('wisdom_keeper_seal')) {
      newlyUnlocked.push('wisdom_keeper_seal');
    }
  }

  return newlyUnlocked;
};

/**
 * Track quiz completion and check achievements
 */
export const trackQuizCompletion = () => {
  const stats = getUserStats();
  const newQuizCount = stats.quizzesCompleted + 1;
  
  updateUserStats({
    quizzesCompleted: newQuizCount
  });

  const newlyUnlocked = [];
  
  if (newQuizCount === 1) {
    if (unlockAchievement('seeker_seal')) {
      newlyUnlocked.push('seeker_seal');
    }
  }
  
  if (newQuizCount >= 5) {
    if (unlockAchievement('scholar_seal')) {
      newlyUnlocked.push('scholar_seal');
    }
  }

  return newlyUnlocked;
};

/**
 * Track hexagram viewing and check achievements
 */
export const trackHexagramView = (hexagramId: number) => {
  const stats = getUserStats();
  const viewedHexagrams = [...new Set([...stats.hexagramsViewed, hexagramId])];
  
  updateUserStats({
    hexagramsViewed: viewedHexagrams
  });

  const newlyUnlocked = [];
  
  if (viewedHexagrams.length >= 10) {
    if (unlockAchievement('explorer_seal')) {
      newlyUnlocked.push('explorer_seal');
    }
  }
  
  if (viewedHexagrams.length >= 64) {
    if (unlockAchievement('master_seal')) {
      newlyUnlocked.push('master_seal');
    }
  }

  return newlyUnlocked;
};