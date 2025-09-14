// TypeScript interfaces for I-Ching hexagram data
export interface Hexagram {
  id: number;
  name_zh: string;
  name_pinyin: string;
  name_en: string;
  trigram_upper: string;
  trigram_lower: string;
  classic_text: string;
  modern_explainer: string;
  study_advice: string[];
  life_advice: string[];
  risk: string[];
  mitigation: string[];
}

export interface HexagramJournalEntry extends Hexagram {
  date: string;
  timestamp: number;
}

// Import the JSON data
import hexagramsData from '../data/hexagrams.json';

// Type assertion to ensure the imported data matches our interface
const hexagrams: Hexagram[] = hexagramsData as Hexagram[];

/**
 * Get all hexagrams
 */
export const getAllHexagrams = (): Hexagram[] => {
  return hexagrams;
};

/**
 * Get a hexagram by ID
 */
export const getHexagramById = (id: number): Hexagram | undefined => {
  return hexagrams.find(hexagram => hexagram.id === id);
};

/**
 * Get a random hexagram
 */
export const getRandomHexagram = (): Hexagram => {
  const randomIndex = Math.floor(Math.random() * hexagrams.length);
  return hexagrams[randomIndex];
};

/**
 * Search hexagrams by name (Chinese, Pinyin, or English)
 */
export const searchHexagrams = (query: string): Hexagram[] => {
  const lowercaseQuery = query.toLowerCase();
  return hexagrams.filter(hexagram => 
    hexagram.name_zh.toLowerCase().includes(lowercaseQuery) ||
    hexagram.name_pinyin.toLowerCase().includes(lowercaseQuery) ||
    hexagram.name_en.toLowerCase().includes(lowercaseQuery)
  );
};

/**
 * Get hexagrams by trigram
 */
export const getHexagramsByTrigram = (trigram: string): Hexagram[] => {
  return hexagrams.filter(hexagram => 
    hexagram.trigram_upper === trigram || hexagram.trigram_lower === trigram
  );
};

/**
 * Journal management functions
 */
export const saveHexagramToJournal = (hexagram: Hexagram): void => {
  const entry: HexagramJournalEntry = {
    ...hexagram,
    date: new Date().toLocaleDateString(),
    timestamp: Date.now()
  };
  
  const existingEntries = getJournalEntries();
  existingEntries.unshift(entry);
  localStorage.setItem('yijournal', JSON.stringify(existingEntries));
};

export const getJournalEntries = (): HexagramJournalEntry[] => {
  const stored = localStorage.getItem('yijournal');
  return stored ? JSON.parse(stored) : [];
};

export const clearJournal = (): void => {
  localStorage.removeItem('yijournal');
};

export const removeJournalEntry = (timestamp: number): void => {
  const entries = getJournalEntries();
  const filtered = entries.filter(entry => entry.timestamp !== timestamp);
  localStorage.setItem('yijournal', JSON.stringify(filtered));
};

/**
 * Utility functions
 */
export const formatHexagramName = (hexagram: Hexagram): string => {
  return `${hexagram.name_zh} (${hexagram.name_pinyin}) - ${hexagram.name_en}`;
};

export const getHexagramSymbol = (hexagram: Hexagram): string => {
  return `${hexagram.trigram_upper}${hexagram.trigram_lower}`;
};

// Export the hexagrams array as default
export default hexagrams;