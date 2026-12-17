"use client";

import { saveLanguage } from "@/components/i18n-provider";
import { findLuckyResult } from "./actions";
import { Camera, Mic, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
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
  const [isLuckyLoading, setIsLuckyLoading] = useState(false);
  const isComposing = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { history, indexed, addHistory, removeHistory } = useSearchStore();

  const router = useRouter();
  const listboxId = 'home-search-suggestions';

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const closeSuggestions = () => {
    setIsFocused(false);
    setActiveIndex(-1);
  };

  const handleSearch = (term: string) => {
    const query = term.trim();
    if (!query) return;

    addHistory(query);
    setInputValue(query);
    closeSuggestions();
    router.push(`/search?${new URLSearchParams({ q: query })}`);
  };

  const handleLuckySearch = async () => {
    const query = inputValue.trim();
    if (!query || isLuckyLoading) return;

    addHistory(query);
    setIsLuckyLoading(true);
    closeSuggestions();
    try {
      const resultUrl = await findLuckyResult(query);
      if (resultUrl) {
        window.location.assign(resultUrl);
        return;
      }
    } catch {
      // Fall back to the regular results page when the lucky lookup fails.
    }
    router.push(`/search?${new URLSearchParams({ q: query })}`);
    setIsLuckyLoading(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSearch(inputValue);
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (isComposing.current || event.nativeEvent.isComposing) return;

    if (event.key === 'Enter' && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey) {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        event.preventDefault();
        handleSearch(suggestions[activeIndex]);
        return;
      }

      if (inputValue.trim()) {
        event.preventDefault();
        handleSearch(inputValue);
      }
      return;
    }

    if (event.key === 'ArrowDown' && suggestions.length) {
      event.preventDefault();
      setActiveIndex(index => (index + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp' && suggestions.length) {
      event.preventDefault();
      setActiveIndex(index => index <= 0 ? suggestions.length - 1 : index - 1);
    } else if (event.key === 'Escape' && isFocused) {
      event.preventDefault();
      closeSuggestions();
    }
  };

  const suggestions = mergeSuggestions(history, indexed, inputValue);
  const hasSuggestions = isFocused && suggestions.length > 0;

  return (
    <div
      suppressHydrationWarning
      className="relative z-20 flex w-full max-w-[720px] flex-col items-center"
      ref={containerRef}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
          setActiveIndex(-1);
        }
      }}
    >
      {/* 搜索框与下拉列表的组合容器 */}
      <form
        role="search"
        aria-label={t('nav.search')}
        action="/search"
        method="get"
        onSubmit={handleSubmit}
        className={`w-full flex flex-col bg-white dark:bg-[#202124] ${
          isFocused
            ? 'absolute top-0 left-0 rounded-[24px] shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)] dark:bg-[#303134] border border-transparent z-30'
            : 'relative border border-[#dfe1e5] dark:border-[#5f6368] rounded-[24px] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] dark:hover:shadow-[0_1px_6px_rgba(0,0,0,0.5)] hover:border-transparent transition-shadow'
        }`}
      >
        <div className="flex items-center px-3 sm:px-4 py-2.5 sm:py-3 w-full">
          <Search aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 dark:text-gray-400 mr-2 sm:mr-3 shrink-0" />
          <input
            type="search"
            name="q"
            autoComplete="off"
            role="combobox"
            aria-label={t('search.placeholder')}
            aria-autocomplete="list"
            aria-expanded={hasSuggestions}
            aria-controls={hasSuggestions ? listboxId : undefined}
            aria-activedescendant={hasSuggestions && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
            className="flex-1 outline-none text-base text-black dark:text-white bg-transparent min-w-0 [&::-webkit-search-cancel-button]:hidden"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setActiveIndex(-1);
              setIsFocused(true);
            }}
            onCompositionStart={() => { isComposing.current = true; }}
            onCompositionEnd={() => { isComposing.current = false; }}
            onKeyDown={handleInputKeyDown}
            onFocus={() => setIsFocused(true)}
          />
          <div className="ml-2 flex shrink-0 items-center gap-2 sm:ml-3 sm:gap-3">
            <span role="img" aria-label={t('search.voice')} title={t('search.voice')} className="rounded-full p-1 text-[#4285f4]">
              <Mic aria-hidden="true" className="h-5 w-5" />
            </span>
            <span role="img" aria-label={t('search.image')} title={t('search.image')} className="inline-flex rounded-full p-1 text-[#5f6368] dark:text-[#bdc1c6]">
              <Camera aria-hidden="true" className="h-5 w-5" />
            </span>
            <Link
              href="/ai"
              aria-label={t('search.ai_mode')}
              className="inline-flex items-center gap-1 rounded-full bg-[#f0f4f9] px-2 py-1.5 text-xs font-medium text-[#1f1f1f] transition-colors hover:bg-gray-200 dark:bg-[#3c4043] dark:text-[#e8eaed] dark:hover:bg-[#4a4d51] sm:px-3"
            >
              <Sparkles aria-hidden="true" className="h-3 w-3" />
              <span className="hidden sm:inline">{t('search.ai_mode')}</span>
            </Link>
          </div>
        </div>

        {isFocused && (
          <div className="w-full pb-4">
            <div className="mx-4 mb-2 border-t border-gray-100 dark:border-[#5f6368]"></div>
            {suggestions.length > 0 && <HistorySuggestions
              id={listboxId}
              label={t('search.suggestions')}
              history={history}
              suggestions={suggestions}
              activeIndex={activeIndex}
              onSelect={handleSearch}
              onRemove={term => { setActiveIndex(-1); removeHistory(term); }}
              deleteLabel={t('search.delete')}
              emptyLabel={t('search.no_suggestions')}
            />}
            {suggestions.length === 0 && <p role="status" className="px-4 py-2 text-center text-sm text-gray-500">
              {inputValue.trim() ? t('search.no_suggestions') : t('search.no_history')}
            </p>}
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="submit"
                className="rounded border border-[#f8f9fa] bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] transition-all hover:border-[#dadce0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-[#303134] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:border-[#5f6368]"
              >
                {t('search.submit')}
              </button>
              <button
                type="button"
                onClick={() => void handleLuckySearch()}
                disabled={isLuckyLoading || !inputValue.trim()}
                className="rounded border border-[#f8f9fa] bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] transition-all hover:border-[#dadce0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#303134] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:border-[#5f6368]"
              >
                {isLuckyLoading ? t('search.lucky_loading') : t('search.lucky')}
              </button>
            </div>
          </div>
        )}
      </form>

      {isFocused && <div aria-hidden="true" className="h-[44px] w-full shrink-0 sm:h-[48px]"></div>}

      {!isFocused && (
        <div className="mt-6 flex gap-2 sm:mt-8">
          <button
            type="button"
            onClick={() => handleSearch(inputValue)}
            className="rounded border border-[#f8f9fa] bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] transition-all hover:border-[#dadce0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-[#303134] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:border-[#5f6368]"
          >
            {t('search.submit')}
          </button>
          <button
            type="button"
            onClick={() => void handleLuckySearch()}
            disabled={isLuckyLoading || !inputValue.trim()}
            className="rounded border border-[#f8f9fa] bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] transition-all hover:border-[#dadce0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#303134] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:border-[#5f6368]"
          >
            {isLuckyLoading ? t('search.lucky_loading') : t('search.lucky')}
          </button>
        </div>
      )}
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
          className="flex items-center px-4 py-2.5 text-[14px] text-gray-700 cursor-pointer hover:bg-gray-100 focus:bg-gray-100 dark:text-[#e8eaed] dark:hover:bg-[#3c4043] dark:focus:bg-[#3c4043]"
        >
          {t('settings_menu.dark_theme')}: {isDark ? t('settings_menu.enabled') : t('settings_menu.disabled')}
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
