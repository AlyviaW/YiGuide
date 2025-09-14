import { motion } from 'framer-motion';
import { useState } from 'react';
import { saveEntry } from '../services/journalService';

const HexagramCard = ({ hexagram, selectedCategory = 'study', onSave }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [adviceType, setAdviceType] = useState('both');

  const getCategoryAdvice = () => {
    const categoryKey = `${selectedCategory}_advice`;
    return hexagram[categoryKey] || hexagram.study_advice || [];
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleSave = () => {
    const entry = saveEntry({
      dateISO: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      hexagramId: hexagram.id,
      adviceType: adviceType
    });
    
    if (onSave) onSave(entry);
  };

  return (
    <motion.div 
      className="perspective-1000 w-full max-w-sm mx-auto"
      initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="relative w-full h-96 cursor-pointer"
        style={{ 
          transformStyle: "preserve-3d",
          willChange: "transform"
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.25, 0.46, 0.45, 0.94],
          type: "spring",
          stiffness: 100,
          damping: 15
        }}
        whileHover={{ 
          scale: 1.02,
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
        }}
        onClick={handleFlip}
      >
        {/* Front Side */}
        <motion.div 
          className="absolute inset-0 scroll-frame backface-hidden"
          style={{ 
            boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)"
          }}
        >
          <div className="scroll-inner h-full flex flex-col items-center justify-center text-center">
            <motion.div 
              className="text-7xl mb-6 drop-shadow-sm"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {hexagram.trigram_upper}{hexagram.trigram_lower}
            </motion.div>
            <motion.h2 
              className="text-2xl font-bold text-stone-700 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {hexagram.name_zh}
            </motion.h2>
            <motion.h3 
              className="text-lg text-stone-600 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {hexagram.name_en}
            </motion.h3>
            <motion.p 
              className="text-sm text-stone-500 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Click to reveal wisdom
            </motion.p>
          </div>
        </motion.div>

        {/* Back Side */}
        <motion.div 
          className="absolute inset-0 scroll-frame backface-hidden overflow-hidden"
          style={{ 
            transform: "rotateY(180deg)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)"
          }}
        >
          <div className="scroll-inner h-full flex flex-col justify-between p-3">
            <div className="flex-1 overflow-y-auto">
              <h3 className="text-sm font-semibold text-stone-700 mb-2">Classic Text</h3>
              <p className="text-xs text-stone-600 mb-3 italic leading-relaxed">
                {hexagram.classic_text}
              </p>
              
              <h3 className="text-sm font-semibold text-stone-700 mb-2">Modern Understanding</h3>
              <p className="text-xs text-stone-600 mb-3 leading-relaxed">
                {hexagram.modern_explainer}
              </p>
              
              <h3 className="text-sm font-semibold text-stone-700 mb-2">
                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Guidance
              </h3>
              <ul className="text-xs text-stone-600 mb-3 leading-relaxed list-disc list-inside">
                {getCategoryAdvice().slice(0, 2).map((advice, index) => (
                  <li key={index} className="mb-1">{advice}</li>
                ))}
              </ul>
            </div>
            
            <div className="mt-3 border-t border-stone-200 pt-3">
              <h4 className="text-xs font-semibold text-stone-700 mb-2">Save Focus:</h4>
              <div className="flex gap-1 mb-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAdviceType('study');
                  }}
                  className={`text-xs px-2 py-1 rounded ${
                    adviceType === 'study' 
                      ? 'bg-stone-600 text-white' 
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  Study
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAdviceType('life');
                  }}
                  className={`text-xs px-2 py-1 rounded ${
                    adviceType === 'life' 
                      ? 'bg-stone-600 text-white' 
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  Life
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAdviceType('both');
                  }}
                  className={`text-xs px-2 py-1 rounded ${
                    adviceType === 'both' 
                      ? 'bg-stone-600 text-white' 
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  Both
                </button>
              </div>
              
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSave();
                }}
                className="w-full bg-stone-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-stone-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Save to Journal
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HexagramCard;