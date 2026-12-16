'use client';

import { Clock3, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { saveLanguage } from '@/components/i18n-provider';
import { useSearchStore } from '@/store';

const subscribe = () => () => {};
const row = 'grid grid-cols-[minmax(6rem,30%)_1fr] items-center gap-4 py-3 text-sm text-[#5f6368] dark:text-[#bdc1c6]';
const select = 'w-full max-w-44 rounded text-[#202124] dark:text-[#e8eaed] border border-[#dadce0] bg-white p-2 dark:border-[#5f6368] dark:bg-[#202124]';

export default function AccountPanel({ lng }: { lng: string }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { history, removeHistory, clearHistory, addHistory } = useSearchStore();
  return (
    <>
      <section className="mt-8 border-b border-[#dadce0] dark:border-[#3c4043]">
        <h2 className="border-b border-[#dadce0] pb-4 text-lg font-medium dark:border-[#3c4043]">{t('account.preferences')}</h2>
        <label className={row}>
          {t('account.language')}
          <select className={select} value={lng} onChange={event => {
            saveLanguage(event.target.value);
            router.refresh();
          }}>
            <option value="zh-CN">简体中文</option>
            <option value="zh-TW">繁體中文</option>
            <option value="en">English</option>
          </select>
        </label>
        <label className={`${row} border-t border-[#dadce0] dark:border-[#3c4043]`}>
          {t('account.theme')}
          <select className={select} value={mounted ? theme ?? 'system' : 'system'} onChange={event => setTheme(event.target.value)}>
            {['system', 'light', 'dark'].map(mode => <option key={mode} value={mode}>{t(`account.${mode}`)}</option>)}
          </select>
        </label>
      </section>
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-medium">{t('account.history')}</h2>
          {mounted && history.length > 0 && (
            <button className="py-2 text-sm text-blue-700 hover:underline dark:text-blue-300"
              onClick={() => { if (window.confirm(t('account.confirm'))) clearHistory(); }}>
              {t('account.clear')}
            </button>
          )}
        </div>
        <p className="mt-2 text-sm leading-6 text-[#5f6368] dark:text-[#bdc1c6]">{t('account.local')}</p>
        {mounted && !history.length && <p role="status" className="pt-4 text-sm">{t('search.no_history')}</p>}
        {mounted && history.length > 0 && (
          <ul className="mt-4 divide-y divide-[#e8eaed] dark:divide-[#3c4043]">
            {history.map(term => (
              <li key={term} className="flex items-center gap-3 text-sm">
                <button className="flex min-w-0 flex-1 items-center gap-4 py-4 text-left hover:underline" onClick={() => {
                  addHistory(term);
                  router.push(`/search?${new URLSearchParams({ q: term })}`);
                }}>
                  <Clock3 size={18} className="shrink-0 text-gray-500" /><span className="truncate">{term}</span>
                </button>
                <button aria-label={`${t('search.delete')} ${term}`} onClick={() => removeHistory(term)} className="rounded p-3 hover:bg-gray-100 dark:hover:bg-[#303134]"><X size={18} /></button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
