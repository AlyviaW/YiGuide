import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getTodaysQuote } from '../services/quoteService';

const DailyQuote = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuote = async () => {
      try {
        const todaysQuote = await getTodaysQuote();
        setQuote(todaysQuote);
      } catch (error) {
        console.error('Error loading daily quote:', error);
      } finally {
        setLoading(false);
      }
    };

    loadQuote();
  }, []);

  if (loading || !quote) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 2, delay: 1 }}
      className="fixed bottom-4 left-4 right-4 pointer-events-none z-10"
    >
      <div className="max-w-md mx-auto text-center">
        <p className="text-stone-600 text-sm italic leading-relaxed">
          "{quote.text}"
        </p>
        <p className="text-stone-500 text-xs mt-1">
          — {quote.source}
        </p>
      </div>
    </motion.div>
  );
};

export default DailyQuote;