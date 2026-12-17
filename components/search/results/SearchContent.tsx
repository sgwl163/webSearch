import type { SponsoredAd } from '@/api/webSearch/ads';
import { SponsoredCard } from '@/components/ads/SponsoredCard';
import Link from 'next/link';
import { maxSearchPage, type SearchRequest, type SearchResponse, type SearchResult } from '@/api/webSearch';
import { Fragment } from 'react';
import { Extensions } from './Extensions';
import { ResultLink } from './ResultLink';
import { ResultThumbnail } from './ResultThumbnail';
import { SiteLogo } from './SiteLogo';
import { splitHighlightedText } from '@/lib/searchSuggestions';

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  return <>{splitHighlightedText(text, terms).map((part, index) => part.highlighted
    ? <mark key={index} className="bg-transparent text-[#d93025] dark:text-[#f28b82]">{part.text}</mark>
    : <span key={index}>{part.text}</span>)}</>;
}

export interface SearchContentProps {
  request: SearchRequest;
  data?: SearchResponse;
  error?: string;
  summary?: string;
  sponsored?: SponsoredAd;
}

function resultURL(value: string) {
  try {
    const url = new URL(value);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    // The index may still contain a malformed URL from an earlier crawl.
  }
}

interface ResultItemProps {
  result: SearchResult;
  url: URL;
  searchId?: string;
  position: number;
  featured: boolean;
  highlightTerms: string[];
}

function ResultItem({ result, url, searchId, position, featured, highlightTerms }: ResultItemProps) {
  const name = result.siteName || url.hostname;

  return (
    <article className={`break-words ${featured ? 'mb-8 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 dark:border-[#3c4043] dark:bg-[#252629] sm:p-5' : 'mb-7'}`}>
      <div className={`flex gap-3 ${featured ? 'items-start' : 'items-center'} text-sm mb-1`}>
        <SiteLogo key={result.siteLogoUrl || name} src={result.siteLogoUrl} name={name} />
        <div className="min-w-0 flex-1">
          <div className="text-[#202124] dark:text-[#dadce0] truncate">{name}</div>
          <div className="text-xs truncate">{url.href}</div>
        </div>
      </div>
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="min-w-0 flex-1">
          <ResultLink
            href={url.href}
            searchId={searchId}
            documentId={result.id}
            source="organic"
            position={position}
            className={`block text-[#1a0dab] dark:text-[#8ab4f8] hover:underline mb-1 ${featured ? 'text-xl font-medium' : 'text-xl'}`}
          >
            <HighlightedText text={result.title || url.hostname} terms={highlightTerms} />
          </ResultLink>
          <p className={`text-sm leading-snug ${featured ? 'line-clamp-4' : 'line-clamp-3'}`}>
            {result.publishedAt && <time dateTime={result.publishedAt}>{result.publishedAt.slice(0, 10)} · </time>}
            <HighlightedText text={result.snippet} terms={highlightTerms} />
          </p>
          {!!result.siteLinks?.length && (
            <nav aria-label={`${name} 站点链接`} className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {result.siteLinks.map((link, index) => (
                <a
                  key={`${link.url}:${link.title}:${index}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a0dab] hover:underline dark:text-[#8ab4f8]"
                >
                  {link.title}
                </a>
              ))}
            </nav>
          )}
        </div>
        {result.imageUrl && <ResultThumbnail key={result.imageUrl} src={result.imageUrl} featured={featured} />}
      </div>
    </article>
  );
}

export function Recommendations({ items, searchId, sponsored }: { items: SearchResult[]; searchId?: string; sponsored?: SponsoredAd }) {
  const links = items.flatMap((item, index) => {
    const url = resultURL(item.url);
    return url ? [{ item, url, position: index + 1 }] : [];
  });
  if (!links.length && !sponsored) return null;
  return (
    <div className={`${links.length ? '' : 'hidden lg:block'} pb-8`}>
      {sponsored && <div className="hidden lg:block"><SponsoredCard ad={sponsored} key={sponsored.token ?? sponsored.url} /></div>}
      {links.length > 0 && <aside aria-label="相关推荐">
      <div className="rounded-2xl border border-[#dadce0] dark:border-[#3c4043] px-5 pt-4">
        <h2 className="text-xl text-[#202124] dark:text-[#e8eaed]">相关推荐</h2>
        <ul className="divide-y divide-gray-200 dark:divide-[#3c4043]">
          {links.map(({ item, url, position }) => (
            <li key={item.id} className="py-4">
              <div className="truncate text-xs mb-1">{item.siteName || url.hostname}</div>
              <ResultLink
                href={url.href}
                searchId={searchId}
                documentId={item.id}
                source="recommendation"
                position={position}
                className="line-clamp-2 break-words text-[#1a0dab] dark:text-[#8ab4f8] hover:underline"
              >
                {item.title}
              </ResultLink>
            </li>
          ))}
        </ul>
      </div>
      </aside>}
    </div>
  );
}

function pageLink({ query, site, period }: SearchRequest, page: number) {
  const params = new URLSearchParams({ q: query });
  if (site) params.set('site', site);
  if (period) params.set('period', period);
  if (page > 1) params.set('page', String(page));
  return `/search?${params}`;
}

export function SearchContent({ request, data, error, summary, sponsored }: SearchContentProps) {
  const { query, page } = request;
  const results = data?.results.flatMap((result, index) => {
    const url = resultURL(result.url);
    // 保留后端返回的自然结果序号，过滤无效链接时也不改变点击归因。
    return url ? [{ result, url, position: index + 1 }] : [];
  }) ?? [];
  const highlightTerms = data?.highlightTerms?.length ? data.highlightTerms : query ? [query] : [];
  const totalPages = data ? Math.min(maxSearchPage, Math.ceil(data.total / data.pageSize)) : 0;
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index);

  return (
    <div className="flex-1 min-w-0 w-full px-4 sm:pl-[172px] sm:pr-8 py-4 sm:py-6 max-w-[850px]">
      {!query && <p>请输入搜索内容。</p>}
      {error && <p role="alert">{error}</p>}
      {summary && <p className="mb-4 text-sm text-[#70757a] sm:mb-6 dark:text-[#9aa0a6]">{summary}</p>}
      {sponsored && <SponsoredCard ad={sponsored} key={sponsored.token ?? sponsored.url} />}
      {data && (
        <>
          {page === 1 && <Extensions items={data.extensions} position={1} />}
          {results.length === 0 && (
            <p className="break-words">
              {page > 1 ? '这一页没有搜索结果。' : `没有找到与“${query}”相关的网页，请尝试其他关键词或放宽筛选条件。`}
            </p>
          )}
          {results.map(({ result, url, position }) => (
            <Fragment key={result.id}>
              {page === 1 && position > 1 && <Extensions items={data.extensions} position={position} />}
              <ResultItem
                result={result}
                url={url}
                searchId={data.searchId}
                position={position}
                featured={page === 1 && position === 1 && Boolean(result.imageUrl)}
                highlightTerms={highlightTerms}
              />
            </Fragment>
          ))}
          {!!data.relatedSearches?.length && (
            <section aria-label="相关搜索" className="mt-8 mb-6">
              <h2 className="mb-4 text-xl text-[#202124] dark:text-[#e8eaed]">相关搜索</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {data.relatedSearches.map(term => (
                  <Link key={term} prefetch={false} href={pageLink({ ...request, query: term }, 1)}
                    className="rounded-3xl bg-[#f1f3f4] px-5 py-3 text-sm font-medium break-words hover:underline dark:bg-[#303134]">
                    {term}
                  </Link>
                ))}
              </div>
            </section>
          )}
          {(page > 1 || data.hasMore) && (
            <nav aria-label="搜索结果分页" className="flex flex-wrap items-center gap-1 mt-8 mb-12 text-[#1a0dab] dark:text-[#8ab4f8]">
              {page > 1 && <Link prefetch={false} href={pageLink(request, page - 1)} className="p-2">上一页</Link>}
              {pages.map(number => number === page ? (
                <span key={number} aria-current="page" className="px-3 py-2 text-[#202124] dark:text-[#e8eaed] border-b-2">{number}</span>
              ) : (
                <Link key={number} prefetch={false} href={pageLink(request, number)} className="px-3 py-2 hover:underline">{number}</Link>
              ))}
              {data.hasMore && page < maxSearchPage && <Link prefetch={false} href={pageLink(request, page + 1)} className="p-2">下一页</Link>}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
