import type { SponsoredAd } from './ads';
import { Http } from '@/utils/request';

export const maxSearchPage = 100;

export async function getHotTerms(): Promise<string[]> {
  const { code, data } = await Http.request<{ hotTerms: string[] }>(
    { method: 'GET', url: '/api/webSearch/hot-terms', cache: 'no-store', timeout: 2000 },
    { auth: false },
  );
  if (code !== 0 || !Array.isArray(data?.hotTerms)) return [];
  return data.hotTerms
    .flatMap(term => typeof term === 'string' && term.trim() ? [term.trim()] : [])
    .slice(0, 30);
}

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
  device?: 'mobile' | 'desktop';
}

export interface ImageSearchResult {
  id: string;
  imageUrl: string;
  description: string;
  altText?: string;
  width?: number;
  height?: number;
  sourceTitle: string;
  sourceUrl: string;
  siteName: string;
}

export interface ImageSearchResponse {
  query: string;
  results: ImageSearchResult[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  responseTime: number;
  highlightTerms?: string[];
}

export interface SearchSiteLink {
  title: string;
  url: string;
  sort: number;
  status: number;
}

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  siteName: string;
  siteLogoUrl?: string;
  siteLinks?: SearchSiteLink[];
  official?: boolean;
  snippet: string;
  publishedAt?: string;
  imageUrl?: string | null;
}

export interface SearchExtension {
  id: string;
  name: string;
  audience: 'all' | 'desktop' | 'mobile';
  position: number;
  content: string;
  sidebarContent: string;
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
  extensions?: SearchExtension[];
}

export function searchImages(params: SearchRequest) {
  return Http.request<ImageSearchResponse>(
    { method: 'POST', url: '/api/webSearch/images', params, cache: 'no-store' },
    { auth: false },
  );
}

export function searchWeb(params: SearchRequest, userAgent?: string | null) {
  return Http.request<SearchResponse>(
    {
      method: 'POST', url: '/api/webSearch/search', params, cache: 'no-store',
      headers: userAgent ? { 'User-Agent': userAgent } : undefined,
    },
    { auth: false },
  );
}
