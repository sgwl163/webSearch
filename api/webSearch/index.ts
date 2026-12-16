import type { SponsoredAd } from './ads';
import { Http } from '@/utils/request';

export const maxSearchPage = 100;
export const searchPeriods = {
  hour: '过去 1 小时',
  day: '过去 24 小时',
  week: '过去 1 周',
  month: '过去 1 个月',
  year: '过去 1 年',
} as const;

export type SearchPeriod = keyof typeof searchPeriods;

export interface SearchRequest {
  query: string;
  page: number;
  pageSize: number;
  site?: string;
  period?: SearchPeriod;
}

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  siteName: string;
  snippet: string;
  publishedAt?: string;
  imageUrl?: string | null;
}

export interface SearchResponse {
  searchId?: string;
  query: string;
  results: SearchResult[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
  responseTime: number; // milliseconds
  highlightTerms?: string[];
  relatedSearches?: string[];
  recommendations?: SearchResult[];
  sponsored?: SponsoredAd[];
}

export function searchWeb(params: SearchRequest) {
  return Http.request<SearchResponse>(
    { method: 'POST', url: '/api/webSearch/search', params, cache: 'no-store' },
    { auth: false },
  );
}
