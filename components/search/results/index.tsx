import { Suspense } from 'react';
import Link from 'next/link';
import { getHotTerms, type ImageSearchResponse, type SearchRequest, type SearchResponse } from '@/api/webSearch';
import { getLocale } from '@/app/i18n';
import { HotTerms } from '@/components/search/HotTerms';
import { normalizeSponsoredAds } from '@/api/webSearch/ads';
import { ImageResults } from './ImageResults';
import { ScrollableHeader } from './ScrollableHeader';
import { NavigationTabs } from './NavigationTabs';
import { SearchContent, Recommendations, SidebarRelatedSearches } from './SearchContent';
import { Extensions } from './Extensions';
import type { SearchFailure } from './SearchResultStatus';

type SearchResultView =
  | { mode: 'web'; data?: SearchResponse }
  | { mode: 'images'; data?: ImageSearchResponse };

export default async function SearchResultsPage({ request, result, error }: {
  request: SearchRequest;
  result: SearchResultView;
  error?: SearchFailure;
}) {
  const { mode, data } = result;
  const webData = mode === 'web' ? result.data : undefined;
  const hotTerms = mode === 'web' ? getHotTerms() : null;
  const { messages: { footer, image_search, search_results } } = await getLocale();
  const ads = request.page === 1 && !request.site && !request.period && webData?.results.length
    ? normalizeSponsoredAds(webData.sponsored) : [];
  const top = ads.find(ad => ad.slot === 'top');
  const side = ads.find(ad => ad.slot === 'side');
  const summary = data && `找到 ${data.total.toLocaleString('zh-CN')} 条结果（用时 ${(data.responseTime / 1000).toFixed(3)} 秒）`;

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#202124] text-[#4d5156] dark:text-[#bdc1c6] font-sans">
      <ScrollableHeader key={`${mode}:${request.query}`} query={request.query} terms={webData?.relatedSearches ?? []} />
      <NavigationTabs summary={summary} request={request} labels={search_results} />
      <main className="flex w-full flex-col items-start lg:flex-row lg:gap-x-6 xl:gap-x-8">
        {mode === 'images' ? (
          <ImageResults request={request} data={result.data} error={error} summary={summary} messages={image_search} labels={search_results} />
        ) : (
          <>
            <SearchContent request={request} data={webData} error={error} summary={summary} sponsored={top} labels={search_results} />
            <div className="w-full max-w-[850px] px-4 empty:hidden sm:pl-[172px] sm:pr-8 lg:mt-16 lg:w-80 lg:shrink-0 lg:border-l lg:border-[#dadce0] lg:px-6 xl:w-[23rem] dark:lg:border-[#3c4043]">
              {request.page === 1 && <Extensions items={webData?.extensions} position="sidebar" />}
              <Recommendations items={webData?.recommendations ?? []} results={webData?.results ?? []} request={request} searchId={webData?.searchId} sponsored={side} />
              <SidebarRelatedSearches terms={webData?.relatedSearches} request={request} />
              {hotTerms && (
                <Suspense fallback={null}>
                  <HotTerms terms={hotTerms} request={request} />
                </Suspense>
              )}
            </div>
          </>
        )}
      </main>

      <footer className="mt-auto bg-[#f2f2f2] dark:bg-[#171717] border-t border-[#ebebeb] dark:border-[#3c4043] py-4">
        <div className="px-4 sm:px-8 text-xs text-[#70757a] dark:text-[#9aa0a6] flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-end">
          <Link href="/ads" className="hover:underline">{footer.ads}</Link>
          <Link href="/ads#apply" className="hover:underline">{footer.business}</Link>
          <Link href="/privacy" className="hover:underline">{footer.privacy}</Link>
          <span>京公网安备11010802047360号</span>
          <span>京ICP备10036305号-7</span>
          <span>增值电信业务经营许可证：合字B2-20090007</span>
        </div>
      </footer>
    </div>
  );
}
