import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { maxSearchPage, searchPeriods, searchWeb, type SearchPeriod, type SearchRequest } from '@/api/webSearch';
import { getLocale } from '@/app/i18n';
import SearchResultsPage from '@/components/search/results';
import { site } from '@/config/Site';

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

  if (!query) return <SearchResultsPage request={request} />;
  if (Array.from(query).length > 200) {
    return <SearchResultsPage request={request} error="搜索词不能超过 200 个字符。" />;
  }
  if (request.site && (request.site.length > 253 || !/^[a-z0-9.-]+$/.test(request.site))) {
    return <SearchResultsPage request={request} error="请输入站点域名，例如 example.com，不含协议或路径。" />;
  }

  // 仅转发 User-Agent 供后端做设备分流，不转发 Cookie 等其他请求头。
  const userAgent = (await headers()).get('user-agent');
  const { code, data, message } = await searchWeb(request, userAgent);
  if (code !== 0 || !Array.isArray(data?.results)) {
    if (message === '该搜索词包含屏蔽词，请更换搜索词') {
      const { messages } = await getLocale();
      return <SearchResultsPage request={request} error={messages.search.blocked} />;
    }
    const error = message === '搜索索引暂不可用' ? message : '搜索服务暂不可用，请稍后重试。';
    return <SearchResultsPage request={request} error={error} />;
  }
  return <SearchResultsPage request={request} data={data} />;
}
