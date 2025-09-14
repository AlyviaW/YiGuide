import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { listEntries, deleteEntry, clearAllEntries } from '../services/journalService';
import { getHexagramById } from '../lib/hexagrams';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [entriesWithHexagrams, setEntriesWithHexagrams] = useState([]);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    const journalEntries = listEntries();
    setEntries(journalEntries);
    
    // Enrich entries with hexagram data
    const enrichedEntries = journalEntries.map(entry => {
      const hexagram = getHexagramById(entry.hexagramId);
      return {
        ...entry,
        hexagram
      };
    }).filter(entry => entry.hexagram); // Filter out entries with missing hexagrams
    
    setEntriesWithHexagrams(enrichedEntries);
  };

  const handleDeleteEntry = (entryId) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      const success = deleteEntry(entryId);
      if (success) {
        loadEntries(); // Reload entries after deletion
      }
    }
  };

  const handleClearJournal = () => {
    if (window.confirm('Are you sure you want to clear your entire journal?')) {
      clearAllEntries();
      loadEntries();
    }
  };

  const formatDate = (dateISO) => {
    return new Date(dateISO).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getAdviceTypeLabel = (adviceType) => {
    switch (adviceType) {
      case 'study': return 'Study Focus';
      case 'life': return 'Life Guidance';
      case 'both': return 'Complete Wisdom';
      default: return 'Guidance';
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-stone-700">Yi Journal</h1>
          <Link 
            to="/"
            className="scroll-frame"
          >
            <div className="scroll-inner px-4 py-2">
              <span className="text-stone-700 font-medium">← Back to Draw</span>
            </div>
          </Link>
        </div>

        {entriesWithHexagrams.length === 0 ? (
          <div className="scroll-frame">
            <div className="scroll-inner text-center py-12">
              <p className="text-stone-600 text-lg mb-4">Your journal is empty</p>
              <p className="text-stone-500">Draw your first hexagram to begin your journey</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <p className="text-stone-600">{entriesWithHexagrams.length} entries</p>
              <button
                onClick={handleClearJournal}
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Clear Journal
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {entriesWithHexagrams.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  className="scroll-frame"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="scroll-inner">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl">{entry.hexagram.trigram_upper}{entry.hexagram.trigram_lower}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-stone-500">{formatDate(entry.dateISO)}</span>
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="text-red-500 hover:text-red-700 text-xs"
                          title="Delete entry"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-stone-700 mb-1 text-sm">
                      {entry.hexagram.name_zh} - {entry.hexagram.name_en}
                    </h3>
                    
                    <div className="mb-2">
                      <span className="text-xs bg-stone-200 text-stone-700 px-2 py-1 rounded">
                        {getAdviceTypeLabel(entry.adviceType)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-stone-600 mb-3 leading-relaxed">
                      {entry.hexagram.modern_explainer}
                    </p>
                    
                    <div className="border-t border-stone-200 pt-3">
                      {entry.adviceType === 'study' || entry.adviceType === 'both' ? (
                        <>
                          <h4 className="text-xs font-semibold text-stone-700 mb-1">Study Advice:</h4>
                          <ul className="text-xs text-stone-600 leading-relaxed list-disc list-inside mb-2">
                            {entry.hexagram.study_advice.slice(0, 2).map((advice, idx) => (
                              <li key={idx} className="mb-1">{advice}</li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                      
                      {entry.adviceType === 'life' || entry.adviceType === 'both' ? (
                        <>
                          <h4 className="text-xs font-semibold text-stone-700 mb-1">Life Advice:</h4>
                          <ul className="text-xs text-stone-600 leading-relaxed list-disc list-inside">
                            {entry.hexagram.life_advice.slice(0, 2).map((advice, idx) => (
                              <li key={idx} className="mb-1">{advice}</li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Journal;