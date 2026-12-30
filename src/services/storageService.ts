import type { ToolDefinition as Tool } from '../types/tools';

export interface HistoryEntry {
  id: string;
  toolId: string;
  timestamp: string;
  operation: string;
  // We do not store sensitive prompt data or full generated output by default for privacy, 
  // unless strictly required. We'll store basic metadata.
}

const FAVORITES_KEY = 'ais_favorites';
const HISTORY_KEY = 'ais_history';
const THEME_KEY = 'ais_theme';

export const storageService = {
  getFavorites: (): string[] => {
    try {
      const data = localStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  toggleFavorite: (toolId: string): boolean => {
    const favs = storageService.getFavorites();
    const index = favs.indexOf(toolId);
    let newFavs = [...favs];
    let isFavorited = false;
    if (index >= 0) {
      newFavs.splice(index, 1);
    } else {
      newFavs.push(toolId);
      isFavorited = true;
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs));
    return isFavorited;
  },
  isFavorite: (toolId: string): boolean => {
    return storageService.getFavorites().includes(toolId);
  },
  getHistory: (): HistoryEntry[] => {
    try {
      const data = localStorage.getItem(HISTORY_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  addHistory: (toolId: string, operation: string) => {
    const history = storageService.getHistory();
    const newEntry: HistoryEntry = {
      id: crypto.randomUUID(),
      toolId,
      timestamp: new Date().toISOString(),
      operation,
    };
    const newHistory = [newEntry, ...history].slice(0, 100);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  },
  clearHistory: () => {
    localStorage.removeItem(HISTORY_KEY);
  },
  deleteHistoryEntry: (id: string) => {
    const history = storageService.getHistory();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.filter(h => h.id !== id)));
  },
  getTheme: (): 'light' | 'dark' | 'system' => {
    try {
      return (localStorage.getItem(THEME_KEY) as 'light' | 'dark' | 'system') || 'system';
    } catch {
      return 'system';
    }
  },
  setTheme: (theme: 'light' | 'dark' | 'system') => {
    localStorage.setItem(THEME_KEY, theme);
  }
};
