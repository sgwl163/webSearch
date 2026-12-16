import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchState {
  history: string[];
  indexed: string[];
  setIndexed: (terms: string[]) => void;
  addHistory: (term: string) => void;
  removeHistory: (term: string) => void;
  clearHistory: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      history: [],
      indexed: [],
      setIndexed: (indexed) => set({ indexed }),
      addHistory: (term) => set((state) => {
        if (!term.trim()) return state;
        return {
          history: [term.trim(), ...state.history.filter(h => h !== term.trim())].slice(0, 10)
        };
      }),
      removeHistory: (term) => set((state) => ({
        history: state.history.filter(h => h !== term)
      })),
      clearHistory: () => set({ history: [], indexed: [] })
    }),
    {
      name: 'google-search-history',
      // Suggestions from the last results page should not become persistent search history.
      partialize: ({ history }) => ({ history }),
    }
  )
);
