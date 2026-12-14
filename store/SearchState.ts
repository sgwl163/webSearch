import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchState {
  history: string[];
  addHistory: (term: string) => void;
  removeHistory: (term: string) => void;
  clearHistory: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      history: [
        '必应搜索', 
        '测试', 
        'telegram', 
        'ee', 
        'telegram 中文 语言 包', 
        'trae', 
        'telegram中文', 
        'mp3剪辑合并大师', 
        '灵兔云', 
        '码发布'
      ],
      addHistory: (term) => set((state) => {
        if (!term.trim()) return state;
        return {
          history: [term.trim(), ...state.history.filter(h => h !== term.trim())].slice(0, 10)
        };
      }),
      removeHistory: (term) => set((state) => ({
        history: state.history.filter(h => h !== term)
      })),
      clearHistory: () => set({ history: [] })
    }),
    {
      name: 'google-search-history',
    }
  )
);
