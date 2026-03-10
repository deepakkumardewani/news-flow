import { create } from 'zustand';

interface FiltersState {
  query: string;
  language: string;
  from: string;
  to: string;
  sortBy: 'publishedAt' | 'relevancy' | 'popularity';
  sources: string[];
  country: string;
  category: string;
  isTopHeadlines: boolean;
  
  setFilter: <K extends keyof Omit<FiltersState, 'setFilter' | 'resetFilters'>>(
    key: K, 
    value: FiltersState[K]
  ) => void;
  resetFilters: () => void;
}

const initialState = {
  query: '',
  language: '',
  from: '',
  to: '',
  sortBy: 'publishedAt' as const,
  sources: [],
  country: '',
  category: '',
  isTopHeadlines: false,
};

export const useFiltersStore = create<FiltersState>((set) => ({
  ...initialState,
  
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  
  resetFilters: () => set(initialState),
}));
