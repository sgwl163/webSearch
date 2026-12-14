"use client";

import { Mic, Camera, Search, Grip, Share2, X, Clock } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useSearchStore } from '@/store';
import { useTranslation } from 'react-i18next';

export const SearchHeader = ({ initialQuery, isScrolled = false }: { initialQuery: string, isScrolled?: boolean }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { history, addHistory, removeHistory } = useSearchStore();

  useEffect(() => {
    setMounted(true);
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (term: string) => {
    if (term.trim()) {
      addHistory(term);
      setInputValue(term);
      setIsFocused(false);
      const targetPath = pathname === '/ai' ? '/ai' : '/search';
      router.push(`${targetPath}?q=${encodeURIComponent(term)}`);
    }
  };

  const filteredHistory = history.filter(h => h.toLowerCase().includes(inputValue.toLowerCase()));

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
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setIsFocused(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch(inputValue);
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
              <ul className="max-h-[250px] sm:max-h-[360px] overflow-y-auto custom-scrollbar">
                {filteredHistory.map((item, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-center px-4 py-2.5 sm:py-2 hover:bg-gray-100 dark:hover:bg-[#3c4043] cursor-pointer text-sm sm:text-base text-black dark:text-white group"
                    onClick={() => handleSearch(item)}
                  >
                    <Clock className="w-4 h-4 text-gray-400 mr-3 shrink-0" />
                    <span className="flex-1 truncate">{item}</span>
                    <span 
                      className="text-xs text-blue-500 hover:underline ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeHistory(item);
                      }}
                    >
                      {t('search.delete')}
                    </span>
                  </li>
                ))}
                {filteredHistory.length === 0 && (
                  <li className="px-4 py-2 text-gray-500 text-sm text-center">{t('search.no_history')}</li>
                )}
              </ul>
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
