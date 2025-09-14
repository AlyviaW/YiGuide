// Journal service for managing I-Ching entries in localStorage

export interface JournalEntry {
  id: string;
  dateISO: string;
  hexagramId: number;
  adviceType: 'study' | 'life' | 'both';
  timestamp: number;
}

const STORAGE_KEY = 'yiguide_journal';

/**
 * Generate a unique ID for journal entries
 */
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Save a new journal entry
 */
export const saveEntry = (entry: Omit<JournalEntry, 'id' | 'timestamp'>): { entry: JournalEntry; achievements: string[] } => {
  const newEntry: JournalEntry = {
    ...entry,
    id: generateId(),
    timestamp: Date.now()
  };

  const entries = listEntries();
  entries.unshift(newEntry);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  
  // Track achievement (import will be handled by the component)
  let achievements: string[] = [];
  try {
    // This will be imported by components that use this service
    achievements = [];
  } catch (error) {
    console.log('Achievement tracking not available');
  }
  
  return { entry: newEntry, achievements };
};

/**
 * List all journal entries ordered by date descending (newest first)
 */
export const listEntries = (): JournalEntry[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const entries: JournalEntry[] = JSON.parse(stored);
    
    // Sort by timestamp descending (newest first)
    return entries.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('Error loading journal entries:', error);
    return [];
  }
};

/**
 * Delete a journal entry by ID
 */
export const deleteEntry = (id: string): boolean => {
  try {
    const entries = listEntries();
    const filteredEntries = entries.filter(entry => entry.id !== id);
    
    if (filteredEntries.length === entries.length) {
      return false; // Entry not found
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredEntries));
    return true;
  } catch (error) {
    console.error('Error deleting journal entry:', error);
    return false;
  }
};

/**
 * Clear all journal entries
 */
export const clearAllEntries = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

/**
 * Get entry count
 */
export const getEntryCount = (): number => {
  return listEntries().length;
};

/**
 * Get entries for a specific date
 */
export const getEntriesForDate = (dateISO: string): JournalEntry[] => {
  return listEntries().filter(entry => entry.dateISO === dateISO);
};

/**
 * Get the most recent entry
 */
export const getLatestEntry = (): JournalEntry | null => {
  const entries = listEntries();
  return entries.length > 0 ? entries[0] : null;
};