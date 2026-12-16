"use client";

import { saveLanguage } from "@/components/i18n-provider";
import { Mic, Camera, Plus, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSearchStore } from '@/store';
import { HistorySuggestions } from '@/components/search/HistorySuggestions';
import { mergeSuggestions } from '@/lib/searchSuggestions';

// 搜索区域组件 (包含输入框、下拉历史和按钮)
export const SearchArea = () => {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const isComposing = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { history, indexed, addHistory, removeHistory } = useSearchStore();

  const router = useRouter();

  useEffect(() => {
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
      router.push(`/search?q=${encodeURIComponent(term)}`);
    }
  };

  const suggestions = mergeSuggestions(history, indexed, inputValue);

  return (
    <div suppressHydrationWarning className="w-full max-w-[720px] relative z-20 flex flex-col items-center" ref={containerRef}>
      {/* 搜索框与下拉列表的组合容器 */}
      <div
        className={`w-full flex flex-col bg-white dark:bg-[#202124] ${
          isFocused
            ? 'absolute top-0 left-0 rounded-[24px] shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)] dark:bg-[#303134] border border-transparent z-30'
            : 'relative border border-[#dfe1e5] dark:border-[#5f6368] rounded-[24px] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] dark:hover:shadow-[0_1px_6px_rgba(0,0,0,0.5)] hover:border-transparent transition-shadow'
        }`}
      >
        <div
          className="flex items-center px-3 sm:px-4 py-2.5 sm:py-3 w-full cursor-text"
          onClick={() => setIsFocused(true)}
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 dark:text-gray-400 mr-2 sm:mr-3 shrink-0" />
          <input
            type="text"
            aria-label={t('search.placeholder')}
            className="flex-1 outline-none text-base text-black dark:text-white bg-transparent min-w-0"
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
          />
          <div className="flex items-center space-x-2 sm:space-x-3 ml-2 sm:ml-3 shrink-0">
            <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-[#4285f4] cursor-pointer hover:scale-110 transition-transform" aria-label={t('search.voice')} />
            <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 dark:text-gray-400 cursor-pointer hover:scale-110 transition-transform hidden sm:block" aria-label={t('search.image')} />
            <button className="flex items-center space-x-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#f0f4f9] dark:bg-[#3c4043] text-[#1f1f1f] dark:text-[#e8eaed] rounded-full text-[10px] sm:text-xs font-medium hover:bg-gray-200 dark:hover:bg-[#4a4d51] transition-colors">
              <Sparkles className="w-3 h-3 text-[#1f1f1f] dark:text-[#e8eaed]" />
              <span className="hidden sm:inline">{t('search.ai_mode')}</span>
            </button>
          </div>
        </div>

        {/* 展开的下拉历史记录和按钮 */}
        {isFocused && (
          <div className="w-full pb-4">
            <div className="border-t border-gray-100 dark:border-[#5f6368] mx-4 mb-2"></div>
              <HistorySuggestions history={history} suggestions={suggestions} activeIndex={activeIndex}
                onSelect={handleSearch} onRemove={term => { setActiveIndex(-1); removeHistory(term); }} deleteLabel={t('search.delete')} emptyLabel={inputValue.trim() ? '暂无匹配建议' : t('search.no_history')} />

            {/* 下拉框内部的按钮 */}
            <div className="flex justify-center space-x-2 sm:space-x-3 mt-4">
              <button onClick={() => handleSearch(inputValue)} className="bg-[#f8f9fa] dark:bg-[#303134] border border-[#f8f9fa] dark:border-[#303134] hover:border-[#dadce0] dark:hover:border-[#5f6368] text-[#3c4043] dark:text-[#e8eaed] px-3 sm:px-4 py-2 rounded text-sm transition-all focus:outline-none">
                {t('search.google_search')}
              </button>
              <button className="bg-[#f8f9fa] dark:bg-[#303134] border border-[#f8f9fa] dark:border-[#303134] hover:border-[#dadce0] dark:hover:border-[#5f6368] text-[#3c4043] dark:text-[#e8eaed] px-3 sm:px-4 py-2 rounded text-sm transition-all focus:outline-none">
                {t('search.lucky')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 占位符：防止展开 absolute 后下方内容跳动 */}
      {isFocused && <div className="h-[44px] sm:h-[48px] w-full shrink-0"></div>}

      {/* 外部常驻按钮（展开时隐藏，以避免与内部按钮重复） */}
      <div className={`flex space-x-2 sm:space-x-3 mt-6 sm:mt-8 transition-opacity ${isFocused ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <button onClick={() => handleSearch(inputValue)} className="bg-[#f8f9fa] dark:bg-[#303134] border border-[#f8f9fa] dark:border-[#303134] hover:border-[#dadce0] dark:hover:border-[#5f6368] text-[#3c4043] dark:text-[#e8eaed] px-3 sm:px-4 py-2 rounded text-sm transition-all focus:outline-none focus:ring-1 ring-blue-500">
          {t('search.google_search')}
        </button>
        <button className="bg-[#f8f9fa] dark:bg-[#303134] border border-[#f8f9fa] dark:border-[#303134] hover:border-[#dadce0] dark:hover:border-[#5f6368] text-[#3c4043] dark:text-[#e8eaed] px-3 sm:px-4 py-2 rounded text-sm transition-all focus:outline-none focus:ring-1 ring-blue-500">
          {t('search.lucky')}
        </button>
      </div>
    </div>
  );
};

export function SettingsMenu() {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === 'dark';
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:underline outline-none">
        {t('footer.settings')}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-56 bg-white dark:bg-[#202124] border-gray-200 dark:border-[#3c4043] rounded-md shadow-lg py-2"
      >
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.search_settings')}
        </DropdownMenuItem>
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.advanced_search')}
        </DropdownMenuItem>
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.your_data')}
        </DropdownMenuItem>
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.search_history')}
        </DropdownMenuItem>
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.search_help')}
        </DropdownMenuItem>
        <DropdownMenuItem className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043]">
          {t('settings_menu.send_feedback')}
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-2 bg-gray-200 dark:bg-[#3c4043]" />

        <DropdownMenuItem
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="px-4 py-2.5 text-[14px] text-gray-700 dark:text-[#e8eaed] cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3c4043] focus:bg-gray-100 dark:focus:bg-[#3c4043] flex items-center"
        >
          {t('settings_menu.dark_theme')}：{isDark ? t('settings_menu.enabled') : t('settings_menu.disabled')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// 语言切换组件
export const LanguageSwitch = () => {
  const { t, i18n } = useTranslation();
  const router = useRouter();

  const languages = [
    { code: 'zh-CN', label: '中文(简体)' },
    { code: 'zh-TW', label: '繁體中文' },
    { code: 'en', label: 'English' }
  ];

  const handleLanguageChange = (code: string) => {
    saveLanguage(code);
    router.refresh();
  };

  return (
    <div suppressHydrationWarning className="mt-6 sm:mt-8 text-[13px] mb-10 text-gray-700 dark:text-gray-300 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 px-4">
      <span>{t('language_switch.offered_in')}</span>
      {languages.map((lng) => (
        <button
          key={lng.code}
          className={`hover:underline ${i18n.language === lng.code ? 'text-[#4d5156] dark:text-[#bdc1c6] font-medium' : 'text-blue-700 dark:text-[#8ab4f8]'}`}
          onClick={() => handleLanguageChange(lng.code)}
        >
          {lng.label}
        </button>
      ))}
    </div>
  );
};
