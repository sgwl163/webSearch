import { Suspense } from 'react';
import Link from 'next/link';
import { getHotTerms } from '@/api/webSearch';
import { getLocale } from '@/app/i18n';
import { HotTerms } from '@/components/search/HotTerms';
import { normalizeSponsoredAds } from '@/api/webSearch/ads';
import type { SearchRequest, SearchResponse } from '@/api/webSearch';
import { ScrollableHeader } from "./ScrollableHeader";
import { NavigationTabs } from "./NavigationTabs";
import { SearchContent, Recommendations } from "./SearchContent";
import { Extensions } from './Extensions';

export default async function SearchResultsPage({ request, data, error }: { request: SearchRequest; data?: SearchResponse; error?: string }) {
  const hotTerms = getHotTerms();
  const { messages: { footer } } = await getLocale();
  const ads = request.page === 1 && !request.site && !request.period && data?.results.length
    ? normalizeSponsoredAds(data.sponsored) : [];
  const top = ads.find(ad => ad.slot === 'top');
  const side = ads.find(ad => ad.slot === 'side');
  const summary = data && `找到 ${data.total.toLocaleString('zh-CN')} 条结果（用时 ${(data.responseTime / 1000).toFixed(3)} 秒）`;

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#202124] text-[#4d5156] dark:text-[#bdc1c6] font-sans">
      <ScrollableHeader key={request.query} query={request.query} terms={data?.relatedSearches ?? []} />
      <NavigationTabs summary={summary} />
      <main className="flex flex-col lg:flex-row items-start w-full">
        <SearchContent request={request} data={data} error={error} summary={summary} sponsored={top} />
        <div className="w-full max-w-[850px] px-4 sm:pl-[172px] sm:pr-8 lg:mt-16 lg:w-80 lg:pl-4 xl:w-96 empty:hidden">
          {request.page === 1 && <Extensions items={data?.extensions} position="sidebar" />}
          <Recommendations items={data?.recommendations ?? []} searchId={data?.searchId} sponsored={side} />
          <Suspense fallback={null}>
            <HotTerms terms={hotTerms} request={request} />
          </Suspense>
        </div>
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
