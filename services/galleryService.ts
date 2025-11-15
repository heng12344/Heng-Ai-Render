import { HistoryItem } from '../types';

const HISTORY_KEY = 'aiArchVizHistory';

export const getHistoryItems = (): HistoryItem[] => {
  try {
    const itemsJson = localStorage.getItem(HISTORY_KEY);
    return itemsJson ? JSON.parse(itemsJson) : [];
  } catch (error) {
    console.error("Error retrieving history items from localStorage", error);
    return [];
  }
};

export const saveHistoryItem = (imageData: string, toolName: string): void => {
  try {
    const items = getHistoryItems();
    const newItem: HistoryItem = {
      id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      imageData,
      toolName,
      timestamp: Date.now(),
    };
    items.unshift(newItem); // Add to the beginning to have newest first by default
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving history item to localStorage", error);
  }
};

export const deleteHistoryItem = (id: string): void => {
  try {
    let items = getHistoryItems();
    items = items.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  // FIX: Corrected a syntax error in the catch block.
  } catch (error) {
    console.error("Error deleting history item from localStorage", error);
  }
};