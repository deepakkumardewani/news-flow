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
  
  setFilter: <K extends keyof Omit<FiltersState, 'setFilter' | 'resetFilters'>>(
    key: K, 
    value: FiltersState[K]
  ) => void;
  resetFilters: () => void;
}

const initialState = {
  query: '',
  language: 'en',
  from: '',
  to: '',
  sortBy: 'publishedAt' as const,
  sources: [],
  country: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY || 'us',
  category: '',
};

export const useFiltersStore = create<FiltersState>((set) => ({
  ...initialState,
  
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  
  resetFilters: () => set(initialState),
}));
