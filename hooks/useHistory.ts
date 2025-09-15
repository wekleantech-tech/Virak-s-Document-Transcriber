import { useState, useEffect, useCallback } from 'react';
import { TranscriptionHistoryItem } from '../types';

const STORAGE_KEY = 'transcriptionHistory';

export function useHistory() {
  const [history, setHistory] = useState<TranscriptionHistoryItem[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(STORAGE_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load history from localStorage:", error);
    }
  }, []);

  const saveHistory = (newHistory: TranscriptionHistoryItem[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
    } catch (error) {
      console.error("Failed to save history to localStorage:", error);
    }
  };

  const addHistoryItem = useCallback((item: { fileName: string; text: string }) => {
    const newHistoryItem: TranscriptionHistoryItem = {
      id: Date.now(),
      ...item,
      date: new Date().toISOString(),
    };
    // Prepend new items to the history array
    const updatedHistory = [newHistoryItem, ...history];
    saveHistory(updatedHistory);
  }, [history]);

  const deleteHistoryItem = useCallback((id: number) => {
    const updatedHistory = history.filter(item => item.id !== id);
    saveHistory(updatedHistory);
  }, [history]);

  const clearHistory = useCallback(() => {
    saveHistory([]);
  }, []);

  return { history, addHistoryItem, deleteHistoryItem, clearHistory };
}
