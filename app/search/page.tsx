import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { maxSearchPage, searchImages, searchPeriods, searchWeb, type SearchPeriod, type SearchRequest } from '@/api/webSearch';
import { getLocale } from '@/app/i18n';
import SearchResultsPage from '@/components/search/results';
import { site } from '@/config/Site';
import { getSearchMode } from '@/lib/searchUrl';

type SearchPageProps = Pick<PageProps<'/search'>, 'searchParams'>;

function first(value: string | string[] | undefined) {
  return ((Array.isArray(value) ? value[0] : value) ?? '').trim();
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = first((await searchParams).q);
  return {
    title: query || 'Search',
    description: query
      ? `Search results for "${query}" on ${site.siteName}.`
      : `Search for content on ${site.siteName}.`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const mode = getSearchMode(first(params.type));
  const query = first(params.q);
  const page = Number(first(params.page));
  const period = first(params.period);
  const request: SearchRequest = {
    query,
    page: Number.isInteger(page) && page > 0 && page <= maxSearchPage ? page : 1,
    pageSize: 10,
    site: first(params.site).toLowerCase() || undefined,
    period: Object.hasOwn(searchPeriods, period) ? period as SearchPeriod : undefined,
  };

  if (!query) return <SearchResultsPage request={request} result={{ mode }} />;
  if (Array.from(query).length > 200) {
    return <SearchResultsPage request={request} result={{ mode }} error={{ message: '搜索词不能超过 200 个字符。' }} />;
  }
  if (request.site && (request.site.length > 253 || !/^[a-z0-9.-]+$/.test(request.site))) {
    return <SearchResultsPage request={request} result={{ mode }} error={{ message: '请输入站点域名，例如 example.com，不含协议或路径。' }} />;
  }

  const userAgent = (await headers()).get('user-agent');
  // Match the web endpoint's device classification for the shared SearchInp payload.
  const mobile = /android|iphone|ipod|windows phone|iemobile|mobile|tablet|ipad|kindle|silk|playbook/i.test(userAgent ?? '');
  const response = mode === 'images'
    ? { mode, ...await searchImages({ ...request, device: mobile ? 'mobile' : 'desktop' }) }
    : { mode, ...await searchWeb(request, userAgent) };

  if (response.code !== 0 || !Array.isArray(response.data?.results)) {
    const { messages } = await getLocale();
    const blocked = response.message === '该搜索词包含屏蔽词，请更换搜索词';
    const message = blocked
      ? messages.search.blocked
      : mode === 'images'
        ? messages.image_search.unavailable
        : response.message === '搜索索引暂不可用' ? response.message : '搜索服务暂不可用，请稍后重试。';
    return <SearchResultsPage request={request} result={{ mode }} error={{ message, retryable: !blocked }} />;
  }
  return <SearchResultsPage request={request} result={response} />;
}
