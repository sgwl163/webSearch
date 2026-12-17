'use client';

import Link from 'next/link';
import { use, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import type { SearchRequest } from '@/api/webSearch';
import { useSearchStore } from '@/store';

const previewSize = 10;

export function HotTerms({ terms, request }: { terms: Promise<string[]>; request?: SearchRequest }) {
  const hotTerms = use(terms);
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();
  const addHistory = useSearchStore(state => state.addHistory);
  const current = request?.query.toLowerCase();
  const visibleTerms = hotTerms.filter(term => term.toLowerCase() !== current);
  if (!visibleTerms.length) return null;

  const listId = request ? 'result-hot-terms' : 'home-hot-terms';
  const displayed = expanded ? visibleTerms : visibleTerms.slice(0, previewSize);
  return (
    <section
      aria-labelledby={`${listId}-title`}
      className={request
        ? 'mb-8 border-t border-[#dadce0] pt-5 dark:border-[#3c4043]'
        : 'my-6 w-full max-w-[720px] px-2'}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id={`${listId}-title`} className="font-medium text-[#202124] dark:text-[#e8eaed]">
          {t('search.hot_terms')}
        </h2>
        {visibleTerms.length > previewSize && (
          <button type="button" aria-expanded={expanded} aria-controls={listId}
            className="flex items-center gap-1 py-1 text-sm hover:underline" onClick={() => setExpanded(!expanded)}>
            {t(expanded ? 'search.collapse_terms' : 'search.show_all_terms')}
            <ChevronDown aria-hidden className={`size-4 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      <ol id={listId} className={`grid gap-x-4 gap-y-1 ${request ? 'grid-cols-2 lg:grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {displayed.map((term, index) => {
          const params = new URLSearchParams({ q: term });
          if (request?.site) params.set('site', request.site);
          if (request?.period) params.set('period', request.period);
          return (
            <li key={term} className="min-w-0">
              <Link href={`/search?${params}`} prefetch={false} onClick={() => addHistory(term)} title={term}
                className="flex items-start gap-2 py-1.5 text-sm text-[#1a0dab] hover:underline dark:text-[#8ab4f8]">
                <span aria-hidden className="w-4 shrink-0 pt-0.5 text-right text-xs tabular-nums text-[#70757a] dark:text-[#9aa0a6]">
                  {index + 1}
                </span>
                <span className={`min-w-0 flex-1 ${request ? 'truncate' : 'break-words'}`}>{term}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
