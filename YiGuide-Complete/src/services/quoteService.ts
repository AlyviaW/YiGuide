// Quote service for managing daily Taoist/I-Ching quotes

export interface Quote {
  id: number;
  text: string;
  source: string;
}

const STORAGE_KEY = 'yiguide_daily_quote';

/**
 * Get all quotes
 */
export const getAllQuotes = async (): Promise<Quote[]> => {
  try {
    const response = await fetch('/src/data/quotes.json');
    return await response.json();
  } catch (error) {
    console.error('Error loading quotes:', error);
    return [];
  }
};

/**
 * Get today's quote (same quote for the entire day)
 */
export const getTodaysQuote = async (): Promise<Quote | null> => {
  try {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (stored) {
      const { date, quote } = JSON.parse(stored);
      if (date === today) {
        return quote;
      }
    }

    // Get new quote for today
    const quotes = await getAllQuotes();
    if (quotes.length === 0) return null;

    // Use date as seed for consistent daily quote
    const dateNum = new Date(today).getTime();
    const quoteIndex = Math.floor(dateNum / (1000 * 60 * 60 * 24)) % quotes.length;
    const todaysQuote = quotes[quoteIndex];

    // Store for today
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      date: today,
      quote: todaysQuote
    }));

    return todaysQuote;
  } catch (error) {
    console.error('Error getting today\'s quote:', error);
    return null;
  }
};

/**
 * Get a random quote (for other uses)
 */
export const getRandomQuote = async (): Promise<Quote | null> => {
  try {
    const quotes = await getAllQuotes();
    if (quotes.length === 0) return null;
    
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  } catch (error) {
    console.error('Error getting random quote:', error);
    return null;
  }
};