import type { SponsoredAd } from '@/api/webSearch/ads';
import { SponsoredCard } from '@/components/ads/SponsoredCard';
import Link from 'next/link';
import type { SearchRequest, SearchResponse, SearchResult } from '@/api/webSearch';
import { searchHref } from '@/lib/searchUrl';
import { SearchPagination } from './SearchPagination';
import { Fragment } from 'react';
import { Extensions } from './Extensions';
import { ResultLink } from './ResultLink';
import { ResultThumbnail } from './ResultThumbnail';
import { SiteLogo } from './SiteLogo';
import { splitHighlightedText } from '@/lib/searchSuggestions';
import { ChevronRight, Search } from 'lucide-react';
import { ResultOptions } from './ResultOptions';
import { EmptySearchResults, SearchResultStatus, type SearchResultStatusProps } from './SearchResultStatus';

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  return <>{splitHighlightedText(text, terms).map((part, index) => part.highlighted
    ? <mark key={index} className="bg-transparent text-[#d93025] dark:text-[#f28b82]">{part.text}</mark>
    : <span key={index}>{part.text}</span>)}</>;
}

interface SearchContentProps extends SearchResultStatusProps {
  data?: SearchResponse;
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
  request: SearchRequest;
}

function ResultItem({ result, url, searchId, position, featured, highlightTerms, request }: ResultItemProps) {
  const name = result.siteName || url.hostname;
  const title = result.title || url.hostname;

  return (
    <article className={`break-words ${featured ? 'mb-8 rounded-2xl border border-[#dadce0] bg-[#f8f9fa]/70 p-4 dark:border-[#3c4043] dark:bg-[#252629] sm:mb-9 sm:p-5' : 'mb-8 sm:mb-9'}`}>
      <div className="mb-1.5 flex items-center gap-2.5 text-sm">
        <SiteLogo key={result.siteLogoUrl || name} src={result.siteLogoUrl} name={name} />
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-1.5 leading-5 text-[#202124] dark:text-[#dadce0]">
            <span className="truncate">{name}</span>
            {result.official && (
              <span
                aria-label="官网认证"
                title="官网认证"
                className="shrink-0 rounded bg-[#5478e8] px-1.5 py-0.5 text-[11px] leading-none text-white"
              >
                官方
              </span>
            )}
          </div>
          <div className="flex min-w-0 items-center gap-1">
            <span className="truncate text-xs leading-[1.125rem] text-[#5f6368] dark:text-[#9aa0a6]">{url.href}</span>
            <ResultOptions href={url.href} title={title} siteName={name} query={request.query} period={request.period} compact />
          </div>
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
            title={title}
            className={`mb-1.5 block truncate text-xl leading-snug text-[#1a0dab] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:text-[#8ab4f8] dark:focus-visible:outline-[#8ab4f8] ${featured ? 'font-medium' : ''}`}
          >
            <HighlightedText text={title} terms={highlightTerms} />
          </ResultLink>
          <p className={`text-sm leading-relaxed text-[#4d5156] dark:text-[#bdc1c6] ${featured ? 'line-clamp-4' : 'line-clamp-3'}`}>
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

export function Recommendations({ items, results, request, searchId, sponsored }: {
  items: SearchResult[];
  results: SearchResult[];
  request: SearchRequest;
  searchId?: string;
  sponsored?: SponsoredAd;
}) {
  const links = items.flatMap((item, index) => {
    const url = resultURL(item.url);
    return url ? [{ item, url, position: index + 1 }] : [];
  });
  const firstResult = request.page === 1 ? results.flatMap((item, index) => {
    const url = resultURL(item.url);
    return url ? [{ item, url, position: index + 1 }] : [];
  })[0] : undefined;
  const lead = links[0] ?? firstResult;
  const leadSource = links.length ? 'recommendation' : 'organic';
  const related = links.slice(1);
  if (!lead && !sponsored) return null;

  return (
    <div className={`${lead ? '' : 'hidden lg:block'} pb-8`}>
      {sponsored && <div className="hidden lg:block"><SponsoredCard ad={sponsored} key={sponsored.token ?? sponsored.url} /></div>}
      {lead && (
        <aside aria-label="搜索信息" className="text-[#202124] dark:text-[#e8eaed]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h2 className="min-w-0 text-[28px] leading-tight font-normal text-balance wrap-anywhere">
              {lead.item.siteName || lead.item.title || lead.url.hostname}
            </h2>
            <ResultOptions href={lead.url.href} title={lead.item.title || lead.url.hostname}
              siteName={lead.item.siteName || lead.url.hostname} query={request.query} period={request.period} />
          </div>
          {lead.item.imageUrl && (
            <ResultLink href={lead.url.href} searchId={searchId} documentId={lead.item.id} source={leadSource} position={lead.position}
              className="mb-4 block overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]">
              <ResultThumbnail key={lead.item.imageUrl} src={lead.item.imageUrl} variant="panel" />
              <span className="sr-only">{lead.item.title}</span>
            </ResultLink>
          )}
          {lead.item.snippet && <p className="mb-5 whitespace-pre-line text-sm leading-7 text-[#3c4043] dark:text-[#bdc1c6]">{lead.item.snippet}</p>}
          <div className="flex items-center gap-2 text-sm text-[#70757a] dark:text-[#9aa0a6]">
            <span className="shrink-0">来源：</span>
            <ResultLink href={lead.url.href} searchId={searchId} documentId={lead.item.id} source={leadSource} position={lead.position}
              className="min-w-0 break-words text-[#1a0dab] hover:underline dark:text-[#8ab4f8]">
              {lead.item.siteName || lead.url.hostname}
            </ResultLink>
            {lead.item.official && <span className="shrink-0 rounded bg-[#5478e8] px-1.5 py-0.5 text-[10px] leading-none text-white">官方</span>}
          </div>
          {related.length > 0 && (
            <div className="mt-5 border-t border-[#dadce0] pt-5 dark:border-[#3c4043]">
              <h3 className="mb-4 text-xl">相关推荐</h3>
              <ul className="grid grid-cols-3 items-start gap-x-3 gap-y-5">
                {related.map(({ item, url, position }) => (
                  <li key={item.id} className="min-w-0">
                    <ResultLink href={url.href} searchId={searchId} documentId={item.id} source="recommendation" position={position}
                      className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]">
                      <div className="relative mb-2 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#f1f3f4] dark:bg-[#303134]">
                        <SiteLogo key={item.siteLogoUrl || url.hostname} src={item.siteLogoUrl} name={item.siteName || url.hostname} size="lg" />
                        {item.imageUrl && <ResultThumbnail key={item.imageUrl} src={item.imageUrl} variant="tile" />}
                      </div>
                      <span className="line-clamp-2 break-words text-xs leading-5 group-hover:underline">{item.title || item.siteName || url.hostname}</span>
                    </ResultLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href={searchHref({ ...request, query: lead.item.siteName || lead.item.title || request.query, page: 1 })} prefetch={false}
            className="mt-6 flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#f1f3f4] px-4 text-sm hover:bg-[#e8eaed] focus-visible:outline-2 focus-visible:outline-[#1a73e8] dark:bg-[#303134] dark:hover:bg-[#3c4043]">
            查看更多
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </aside>
      )}
    </div>
  );
}

export function SidebarRelatedSearches({ terms, request }: { terms?: string[]; request: SearchRequest }) {
  if (!terms?.length) return null;

  return (
    <section aria-labelledby="sidebar-related-searches" className="mb-8 hidden border-t border-[#dadce0] pt-5 lg:block dark:border-[#3c4043]">
      <h2 id="sidebar-related-searches" className="mb-3 text-xl text-[#202124] dark:text-[#e8eaed]">相关搜索</h2>
      <ul className="grid gap-2">
        {terms.slice(0, 4).map(term => (
          <li key={term}>
            <Link href={searchHref({ ...request, query: term, page: 1 })} prefetch={false}
              className="flex min-h-9 items-center gap-2.5 rounded-lg bg-[#f1f3f4] px-3 py-2 text-sm text-[#202124] hover:bg-[#e8eaed] hover:underline focus-visible:outline-2 focus-visible:outline-[#1a73e8] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:bg-[#3c4043]">
              <Search aria-hidden="true" className="size-4 shrink-0 text-[#70757a] dark:text-[#9aa0a6]" />
              <span className="min-w-0 wrap-anywhere">{term}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SearchContent({ request, data, error, summary, sponsored, labels }: SearchContentProps) {
  const { query, page } = request;
  const results = data?.results.flatMap((result, index) => {
    const url = resultURL(result.url);
    // 保留后端返回的自然结果序号，过滤无效链接时也不改变点击归因。
    return url ? [{ result, url, position: index + 1 }] : [];
  }) ?? [];
  const highlightTerms = data?.highlightTerms?.length ? data.highlightTerms : query ? [query] : [];

  return (
    <div className="flex-1 min-w-0 w-full px-4 sm:pl-[172px] sm:pr-8 py-4 sm:py-6 max-w-[850px]">
      {!query && <p>请输入搜索内容。</p>}
      <SearchResultStatus error={error} summary={summary} labels={labels} />
      {sponsored && <SponsoredCard ad={sponsored} key={sponsored.token ?? sponsored.url} />}
      {data && (
        <>
          {page === 1 && <Extensions items={data.extensions} position={1} />}
          {results.length === 0 && (
            <EmptySearchResults request={request} mode="web" labels={labels}>
              {page > 1 ? '这一页没有搜索结果。' : `没有找到与“${query}”相关的网页，请尝试其他关键词或放宽筛选条件。`}
            </EmptySearchResults>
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
                request={request}
              />
            </Fragment>
          ))}
          {!!data.relatedSearches?.length && (
            <section aria-label="用户还搜索了" className="mt-9 mb-7">
              <h2 className="mb-4 text-[22px] font-normal text-[#202124] dark:text-[#e8eaed]">用户还搜索了</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {data.relatedSearches.map(term => (
                  <Link key={term} prefetch={false} href={searchHref({ ...request, query: term, page: 1 })}
                    className="flex min-h-14 min-w-0 items-center justify-between gap-4 rounded-xl bg-[#f1f3f4] px-5 py-3 text-base font-semibold text-[#202124] hover:bg-[#e8eaed] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:bg-[#3c4043]">
                    <span className="min-w-0 break-words">{term}</span>
                    <Search aria-hidden="true" className="size-5 shrink-0 text-[#80868b] dark:text-[#9aa0a6]" />
                  </Link>
                ))}
              </div>
            </section>
          )}
          <SearchPagination request={request} data={data} />
        </>
      )}
    </div>
  );
}
