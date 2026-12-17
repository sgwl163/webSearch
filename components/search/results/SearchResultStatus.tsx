import type { ReactNode } from 'react';
import Link from 'next/link';
import type { SearchPeriod, SearchRequest } from '@/api/webSearch';
import { buttonVariants } from '@/components/ui/button';
import { searchHref, type SearchMode } from '@/lib/searchUrl';
import { RetrySearchButton } from './RetrySearchButton';

export type SearchFailure = { message: string; retryable?: boolean };
type SearchLabels = {
  site_filter: string;
  remove_filter: string;
  clear_filters: string;
  broaden: string;
  first_page: string;
  retry: string;
  periods: Record<SearchPeriod, string>;
};

export interface SearchResultStatusProps {
  request: SearchRequest;
  summary?: string;
  error?: SearchFailure;
  labels: SearchLabels;
}

export function SearchResultStatus({ summary, error, labels }: Pick<SearchResultStatusProps, 'summary' | 'error' | 'labels'>) {
  return (
    <>
      {summary && <p className="mb-4 text-sm text-[#70757a] dark:text-[#9aa0a6] sm:mb-6">{summary}</p>}
      {error && (
        <div className="space-y-3">
          <p role="alert" className="wrap-anywhere">{error.message}</p>
          {error.retryable && <RetrySearchButton label={labels.retry} />}
        </div>
      )}
    </>
  );
}

export function EmptySearchResults({ request, mode, labels, children }: Pick<SearchResultStatusProps, 'request' | 'labels'> & {
  mode: SearchMode;
  children: ReactNode;
}) {
  const { query, site, period, page } = request;
  const actionClass = buttonVariants({ variant: 'outline', size: 'lg' });

  return (
    <div className="space-y-3">
      <p className="wrap-anywhere">{children}</p>
      {(site || period || page > 1) && (
        <div className="flex flex-wrap gap-2">
          {(site || period) && (
            <Link href={searchHref({ query }, mode)} prefetch={false} className={actionClass}>{labels.broaden}</Link>
          )}
          {page > 1 && (
            <Link href={searchHref({ query, site, period }, mode)} prefetch={false} className={actionClass}>{labels.first_page}</Link>
          )}
        </div>
      )}
    </div>
  );
}
