"use client";

import { Mic, Camera, Search, Grip, Share2, X } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useSearchStore } from '@/store';
import { HistorySuggestions } from '@/components/search/HistorySuggestions';
import { mergeSuggestions } from '@/lib/searchSuggestions';
import { useTranslation } from 'react-i18next';

export const SearchHeader = ({ initialQuery, isScrolled = false }: { initialQuery: string, isScrolled?: boolean }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const isComposing = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { history, indexed, addHistory, removeHistory } = useSearchStore();

  useEffect(() => {
    // Local persisted history is rendered only after hydration to avoid a server/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false); setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (term: string) => {
    if (term.trim()) {
      addHistory(term);
      setInputValue(term);
      setIsFocused(false); setActiveIndex(-1);
      const targetPath = pathname === '/ai' ? '/ai' : '/search';
      const params = new URLSearchParams({ q: term.trim() });
      if (targetPath === '/search') {
        const filters = new URLSearchParams(window.location.search);
        for (const key of ['site', 'period']) {
          const value = filters.get(key);
          if (value) params.set(key, value);
        }
      }
      router.push(`${targetPath}?${params}`);
    }
  };

  const suggestions = mergeSuggestions(history, indexed, inputValue);

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center px-4 sm:px-8 bg-white dark:bg-[#202124] relative z-20 gap-4 sm:gap-0 transition-all duration-200 ${isScrolled ? 'py-2 sm:py-3' : 'py-3 sm:py-6'}`}>
      {/* 移动端顶部：Logo + 头像 */}
      <div className="flex items-center justify-between sm:hidden w-full">
        <Link href="/" className="select-none tracking-tighter flex items-end">
          <span className="text-2xl leading-[0.8] font-medium text-[#4285f4]">G</span>
          <span className="text-xl leading-[0.8] font-medium text-[#ea4335]">o</span>
          <span className="text-xl leading-[0.8] font-medium text-[#fbbc05]">o</span>
          <span className="text-xl leading-[0.8] font-medium text-[#4285f4]">g</span>
          <span className="text-xl leading-[0.8] font-medium text-[#34a853]">l</span>
          <span className="text-xl leading-[0.8] font-medium text-[#ea4335] mr-1">e</span>
        </Link>
        <Link href="/user">
          <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold hover:ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-[#202124] transition-all shrink-0">
            A
          </button>
        </Link>
      </div>

      {/* 桌面端 Logo */}
      <Link href="/" className="hidden sm:flex mr-6 sm:mr-10 select-none tracking-tighter items-end">
        <span className="text-[2rem] leading-[0.8] font-medium text-[#4285f4]">G</span>
        <span className="text-[1.5rem] leading-[0.8] font-medium text-[#ea4335]">o</span>
        <span className="text-[1.5rem] leading-[0.8] font-medium text-[#fbbc05]">o</span>
        <span className="text-[1.5rem] leading-[0.8] font-medium text-[#4285f4]">g</span>
        <span className="text-[1.5rem] leading-[0.8] font-medium text-[#34a853]">l</span>
        <span className="text-[1.5rem] leading-[0.8] font-medium text-[#ea4335] mr-1">e</span>
      </Link>

      {/* 搜索框容器 */}
      <div className="w-full sm:flex-1 max-w-[850px] relative h-[44px] sm:h-[48px]" ref={containerRef}>
        <div 
          className={`absolute top-0 flex flex-col bg-white dark:bg-[#303134] transition-shadow ${
            isFocused
              ? 'left-0 sm:-left-6 w-full sm:w-[calc(100%+24px)] rounded-2xl sm:rounded-3xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] sm:shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5)] sm:dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)] border border-transparent z-50'
              : 'left-0 w-full rounded-full border border-gray-200 dark:border-[#5f6368] sm:border-transparent sm:dark:border-transparent hover:border-transparent dark:hover:border-transparent sm:shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] sm:dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)] hover:shadow-[0_2px_8px_1px_rgba(64,60,67,0.24)] dark:hover:shadow-[0_2px_8px_1px_rgba(0,0,0,0.6)] z-10'
          }`}
        >
          <div className={`flex items-center py-2 sm:py-3 cursor-text ${isFocused ? 'px-4 sm:pl-4 sm:pr-6' : 'px-4 sm:px-6'}`} onClick={() => setIsFocused(true)}>
            {isFocused && (
              <Search className="hidden sm:block w-5 h-5 text-gray-400 mr-3 shrink-0" />
            )}
            <input
              type="text"
              aria-label={t('search.placeholder')}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setActiveIndex(-1);
                setIsFocused(true);
              }}
              onCompositionStart={() => { isComposing.current = true; }}
              onCompositionEnd={() => { isComposing.current = false; }}
              onKeyDown={(e) => {
                if (isComposing.current || e.nativeEvent.isComposing) return;
                if (e.key === 'ArrowDown' && suggestions.length) { e.preventDefault(); setActiveIndex(index => (index + 1) % suggestions.length); }
                else if (e.key === 'ArrowUp' && suggestions.length) { e.preventDefault(); setActiveIndex(index => index <= 0 ? suggestions.length - 1 : index - 1); }
                else if (e.key === 'Escape') { setIsFocused(false); setActiveIndex(-1); }
                else if (e.key === 'Enter') handleSearch(isFocused ? (suggestions[activeIndex] ?? inputValue) : inputValue);
              }}
              onFocus={() => setIsFocused(true)}
              className="flex-1 outline-none text-base text-black dark:text-white bg-transparent min-w-0"
            />
            
            <div className="flex items-center shrink-0 ml-2 space-x-2 sm:space-x-4">
              {inputValue && (
                <>
                  <X 
                    className="w-5 h-5 text-[#5f6368] dark:text-[#9aa0a6] cursor-pointer hover:text-[#202124] dark:hover:text-white" 
                    onClick={() => {
                      setInputValue("");
                      setActiveIndex(-1);
                      setIsFocused(true);
                    }}
                  />
                  <div className="h-6 border-l border-[#dadce0] dark:border-[#5f6368]"></div>
                </>
              )}
              <Mic className="hidden sm:block w-5 h-5 text-[#5f6368] dark:text-[#9aa0a6] cursor-pointer hover:text-[#202124] dark:hover:text-white" />
              <Camera className="hidden sm:block w-5 h-5 text-[#5f6368] dark:text-[#9aa0a6] cursor-pointer hover:text-[#202124] dark:hover:text-white" />
              <Search 
                className="w-5 h-5 text-[#5f6368] dark:text-[#9aa0a6] cursor-pointer hover:text-[#202124] dark:hover:text-white" 
                onClick={() => handleSearch(inputValue)}
              />
            </div>
          </div>

          {/* 展开的下拉历史记录 */}
          {isFocused && mounted && (
            <div className="w-full pb-4">
              <div className="border-t border-gray-100 dark:border-[#5f6368] mx-4 mb-2"></div>
              <HistorySuggestions history={history} suggestions={suggestions} activeIndex={activeIndex}
                onSelect={handleSearch} onRemove={term => { setActiveIndex(-1); removeHistory(term); }} deleteLabel={t('search.delete')} emptyLabel={inputValue.trim() ? '暂无匹配建议' : t('search.no_history')} />
              <div className="flex justify-end px-4 mt-2">
                <span className="text-[11px] text-[#70757a] hover:underline cursor-pointer italic">{t('search.report_inappropriate')}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 右侧工具栏 (仅桌面端) */}
      <div className="hidden sm:flex items-center space-x-4 ml-auto pl-4">
        <button className="hidden sm:block p-2 hover:bg-gray-100 dark:hover:bg-[#303134] rounded-full transition-colors">
          <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <button className="hidden sm:block p-2 hover:bg-gray-100 dark:hover:bg-[#303134] rounded-full transition-colors">
          <Grip className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <Link href="/user">
          <button className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold hover:ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-[#202124] transition-all shrink-0">
            A
          </button>
        </Link>
      </div>
    </div>
  );
};
