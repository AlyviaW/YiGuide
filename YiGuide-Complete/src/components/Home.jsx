import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import DrawButton from './DrawButton';
import HexagramCard from './HexagramCard';
import TaijiSpinner from './TaijiSpinner';
import CloudDecoration from './CloudDecoration';
import CategorySelector from './CategorySelector';
import Quiz from './Quiz';
import DailyQuote from './DailyQuote';
import { getRandomHexagram } from '../lib/hexagrams';
import { trackJournalEntry, trackQuizCompletion } from '../services/achievementService';

const Home = () => {
  const [currentHexagram, setCurrentHexagram] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('study');
  const [achievementMessage, setAchievementMessage] = useState('');

  const handleDraw = async () => {
    setIsDrawing(true);
    setCurrentHexagram(null);
    
    // Minimum 1s spinner time for better UX
    const startTime = Date.now();
    const hexagram = getRandomHexagram();
    
    const elapsed = Date.now() - startTime;
    const remainingTime = Math.max(1000 - elapsed, 0);
    
    setTimeout(() => {
      setCurrentHexagram(hexagram);
      setIsDrawing(false);
    }, remainingTime);
  };

  const handleSave = (entry) => {
    try {
      const achievements = trackJournalEntry();
      if (achievements.length > 0) {
        setAchievementMessage(`🏆 Achievement unlocked: ${achievements[0].replace('_', ' ')}`);
        setTimeout(() => setAchievementMessage(''), 4000);
      }
    } catch (error) {
      console.log('Achievement tracking not available');
    }
    
    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 2000);
  };

  const handleQuizComplete = (quizResult) => {
    try {
      const achievements = trackQuizCompletion();
      if (achievements.length > 0) {
        setAchievementMessage(`🏆 Achievement unlocked: ${achievements[0].replace('_', ' ')}`);
        setTimeout(() => setAchievementMessage(''), 4000);
      }
    } catch (error) {
      console.log('Achievement tracking not available');
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <CloudDecoration />
      <TaijiSpinner isSpinning={isDrawing} isOverlay={true} />
      
      <div className="max-w-screen-sm mx-auto text-center px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 sm:mb-12"
        >
          <motion.h1 
            className="text-4xl sm:text-5xl font-bold text-stone-700 mb-4 drop-shadow-sm"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            YiGuide
          </motion.h1>
          <motion.p 
            className="text-stone-600 text-lg mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Ancient wisdom for modern life
          </motion.p>
          <motion.p 
            className="text-stone-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Draw from the I-Ching hexagrams to receive guidance 
            for your studies and daily journey.
          </motion.p>
        </motion.div>

        {/* Navigation */}
        <motion.div 
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/journal" className="scroll-frame">
              <motion.div 
                className="scroll-inner px-4 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-stone-700 font-medium">📖 Journal</span>
              </motion.div>
            </Link>
            <Link to="/explore" className="scroll-frame">
              <motion.div 
                className="scroll-inner px-4 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-stone-700 font-medium">🗺️ Explore</span>
              </motion.div>
            </Link>
            <Link to="/achievements" className="scroll-frame">
              <motion.div 
                className="scroll-inner px-4 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-stone-700 font-medium">🏆 Achievements</span>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Category Selection */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <CategorySelector 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </motion.div>

        {/* Drawing Section */}
        <motion.div 
          className="mb-8 sm:mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
        >
          <DrawButton onDraw={handleDraw} isDrawing={isDrawing} />
        </motion.div>

        {/* Hexagram Card */}
        <AnimatePresence mode="wait">
          {currentHexagram && !isDrawing && (
            <motion.div
              key={currentHexagram.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ 
                duration: 0.6, 
                ease: "easeOut",
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              className="w-full"
            >
              <HexagramCard 
                hexagram={currentHexagram} 
                selectedCategory={selectedCategory}
                onSave={handleSave} 
              />
              <Quiz 
                hexagram={currentHexagram}
                onComplete={handleQuizComplete}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages */}
        <AnimatePresence>
          {showSaveMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-4 text-green-600 font-medium"
            >
              Saved to your journal ✓
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {achievementMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-4 text-amber-600 font-medium text-center"
            >
              {achievementMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <DailyQuote />
    </div>
  );
};

export default Home;