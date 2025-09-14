import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getAllAchievements, getUnlockedAchievements, getUserStats } from '../services/achievementService';

const AchievementCard = ({ achievement, isUnlocked, unlockedAt }) => {
  return (
    <motion.div
      className={`scroll-frame ${isUnlocked ? '' : 'opacity-60'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isUnlocked ? 1 : 0.6, y: 0 }}
      whileHover={{ scale: isUnlocked ? 1.02 : 1 }}
    >
      <div className="scroll-inner p-6 text-center">
        <div className={`text-4xl mb-3 ${isUnlocked ? '' : 'grayscale'}`}>
          {achievement.icon}
        </div>
        
        <h3 className={`text-lg font-bold mb-2 ${
          isUnlocked ? 'text-stone-700' : 'text-stone-500'
        }`}>
          {achievement.name}
        </h3>
        
        <p className={`text-sm mb-3 leading-relaxed ${
          isUnlocked ? 'text-stone-600' : 'text-stone-400'
        }`}>
          {achievement.description}
        </p>
        
        <div className={`text-xs ${
          isUnlocked ? 'text-stone-500' : 'text-stone-400'
        }`}>
          {isUnlocked ? (
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
              Unlocked {new Date(unlockedAt).toLocaleDateString()}
            </span>
          ) : (
            <span className="bg-stone-100 text-stone-500 px-2 py-1 rounded-full">
              {achievement.requirement}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [allAchievements, unlocked, userStats] = await Promise.all([
          getAllAchievements(),
          getUnlockedAchievements(),
          getUserStats()
        ]);
        
        setAchievements(allAchievements);
        setUnlockedAchievements(unlocked);
        setStats(userStats);
      } catch (error) {
        console.error('Error loading achievements:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getUnlockedData = (achievementId) => {
    const unlocked = unlockedAchievements.find(a => a.id === achievementId);
    return unlocked ? { isUnlocked: true, unlockedAt: unlocked.unlockedAt } : { isUnlocked: false };
  };

  const unlockedCount = unlockedAchievements.length;
  const totalCount = achievements.length;
  const progressPercentage = totalCount > 0 ? (unlockedCount / totalCount) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen p-4 sm:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🏆</div>
          <p className="text-stone-600">Loading achievements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-stone-700 mb-2">
              Achievement Gallery
            </h1>
            <p className="text-stone-600">
              Your journey through the I-Ching wisdom
            </p>
          </div>
          <Link to="/" className="scroll-frame">
            <div className="scroll-inner px-4 py-2">
              <span className="text-stone-700 font-medium">← Back to Draw</span>
            </div>
          </Link>
        </div>

        {/* Progress Overview */}
        <div className="scroll-frame mb-8">
          <div className="scroll-inner p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-stone-700 mb-2">
                Progress Overview
              </h2>
              <div className="text-3xl font-bold text-stone-600">
                {unlockedCount} / {totalCount}
              </div>
              <p className="text-stone-500 text-sm">Seals Unlocked</p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-stone-200 rounded-full h-3 mb-6">
              <motion.div
                className="bg-gradient-to-r from-stone-400 to-stone-600 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-stone-700">
                  {stats.journalEntries || 0}
                </div>
                <div className="text-xs text-stone-500">Journal Entries</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-stone-700">
                  {stats.quizzesCompleted || 0}
                </div>
                <div className="text-xs text-stone-500">Quizzes Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-stone-700">
                  {stats.hexagramsViewed?.length || 0}
                </div>
                <div className="text-xs text-stone-500">Hexagrams Viewed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-stone-700">
                  {stats.journalStreak || 0}
                </div>
                <div className="text-xs text-stone-500">Day Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => {
            const { isUnlocked, unlockedAt } = getUnlockedData(achievement.id);
            return (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                isUnlocked={isUnlocked}
                unlockedAt={unlockedAt}
              />
            );
          })}
        </div>

        {/* Encouragement */}
        {unlockedCount < totalCount && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <div className="scroll-frame inline-block">
              <div className="scroll-inner px-6 py-4">
                <p className="text-stone-600 text-sm">
                  Continue your journey to unlock more seals! 
                  <br />
                  <span className="text-stone-500">
                    Draw hexagrams, complete quizzes, and build your wisdom collection.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Achievements;