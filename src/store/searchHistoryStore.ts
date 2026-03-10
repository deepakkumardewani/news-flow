import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchHistoryState {
  history: string[];
  addSearch: (query: string) => void;
  clearHistory: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      history: [],
      addSearch: (query) => set((state) => {
        const trimmed = query.trim();
        if (!trimmed) return state;
        // Remove if already exists, then add to front, keep max 10
        const newHistory = [trimmed, ...state.history.filter(q => q !== trimmed)].slice(0, 10);
        return { history: newHistory };
      }),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'newsflow-search-history',
    }
  )
);
