import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getAllHexagrams } from '../lib/hexagrams';
import { trackHexagramView } from '../services/achievementService';

const ExploreCard = ({ hexagram, onView }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped && onView) {
      onView(hexagram.id);
    }
  };

  return (
    <motion.div
      className="perspective-1000 h-64"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="relative w-full h-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        onClick={handleFlip}
      >
        {/* Front Side */}
        <div className="absolute inset-0 scroll-frame backface-hidden">
          <div className="scroll-inner h-full flex flex-col items-center justify-center text-center p-4">
            <div className="text-4xl mb-3">
              {hexagram.trigram_upper}{hexagram.trigram_lower}
            </div>
            <h3 className="text-lg font-bold text-stone-700 mb-1">
              {hexagram.name_zh}
            </h3>
            <h4 className="text-sm text-stone-600 mb-2">
              {hexagram.name_en}
            </h4>
            <p className="text-xs text-stone-500 italic">
              Click to explore
            </p>
          </div>
        </div>

        {/* Back Side */}
        <div 
          className="absolute inset-0 scroll-frame backface-hidden overflow-hidden"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="scroll-inner h-full p-3 flex flex-col">
            <h4 className="text-sm font-semibold text-stone-700 mb-2">
              Understanding
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed mb-3 flex-1 overflow-y-auto">
              {hexagram.modern_explainer}
            </p>
            
            <div className="border-t border-stone-200 pt-2">
              <h5 className="text-xs font-semibold text-stone-700 mb-1">
                Key Guidance:
              </h5>
              <ul className="text-xs text-stone-600 list-disc list-inside">
                {hexagram.study_advice?.slice(0, 2).map((advice, index) => (
                  <li key={index} className="mb-1 leading-tight">{advice}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Explore = () => {
  const [hexagrams, setHexagrams] = useState([]);
  const [filteredHexagrams, setFilteredHexagrams] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHexagrams = async () => {
      try {
        const allHexagrams = getAllHexagrams();
        setHexagrams(allHexagrams);
        setFilteredHexagrams(allHexagrams);
      } catch (error) {
        console.error('Error loading hexagrams:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHexagrams();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredHexagrams(hexagrams);
    } else {
      const filtered = hexagrams.filter(hexagram =>
        hexagram.name_zh.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hexagram.name_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hexagram.name_pinyin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hexagram.modern_explainer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredHexagrams(filtered);
    }
  }, [searchTerm, hexagrams]);

  const handleHexagramView = (hexagramId) => {
    try {
      trackHexagramView(hexagramId);
    } catch (error) {
      console.log('Achievement tracking not available');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen p-4 sm:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">☯️</div>
          <p className="text-stone-600">Loading hexagram library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-stone-700 mb-2">
              Hexagram Library
            </h1>
            <p className="text-stone-600">
              Explore the complete I-Ching wisdom collection
            </p>
          </div>
          <Link to="/" className="scroll-frame">
            <div className="scroll-inner px-4 py-2">
              <span className="text-stone-700 font-medium">← Back to Draw</span>
            </div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search hexagrams by name or theme..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="text-center mb-8">
          <p className="text-stone-600 text-sm">
            {filteredHexagrams.length} of {hexagrams.length} hexagrams
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Hexagram Grid */}
        <AnimatePresence>
          {filteredHexagrams.length > 0 ? (
            <motion.div 
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              layout
            >
              {filteredHexagrams.map((hexagram, index) => (
                <motion.div
                  key={hexagram.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ExploreCard 
                    hexagram={hexagram} 
                    onView={handleHexagramView}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-stone-700 mb-2">
                No hexagrams found
              </h3>
              <p className="text-stone-600 mb-4">
                Try adjusting your search terms
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="scroll-frame"
              >
                <div className="scroll-inner px-4 py-2">
                  <span className="text-stone-700 font-medium">Clear Search</span>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Explore;