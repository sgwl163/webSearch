import type { ImageSearchResponse, ImageSearchResult } from '@/api/webSearch';
import { ImageSearchThumbnail } from './ResultThumbnail';
import { SearchPagination } from './SearchPagination';
import { EmptySearchResults, SearchResultStatus, type SearchResultStatusProps } from './SearchResultStatus';

type ImageMessages = {
  prompt: string;
  empty: string;
  empty_page: string;
  no_thumbnail: string;
  no_source: string;
};

function resultUrl(value: string, httpsOnly = false) {
  try {
    const url = new URL(value);
    const allowedProtocol = url.protocol === 'https:' || (!httpsOnly && url.protocol === 'http:');
    if (allowedProtocol && !url.username && !url.password) return url;
  } catch {
    // Invalid crawler URLs cannot be loaded or used as link destinations.
  }
  return null;
}

function ImageCard({ result, messages }: { result: ImageSearchResult; messages: ImageMessages }) {
  const imageUrl = resultUrl(result.imageUrl, true)?.href ?? null;
  const sourceUrl = resultUrl(result.sourceUrl);
  const sourceTitle = result.sourceTitle?.trim();
  const siteName = result.siteName?.trim() || sourceUrl?.hostname || messages.no_source;
  const description = result.description?.trim() || result.altText?.trim() || sourceTitle || siteName;
  const content = (
    <>
      <ImageSearchThumbnail key={imageUrl} src={imageUrl} alt={result.altText?.trim() || ''} fallback={messages.no_thumbnail} />
      <div className="min-w-0 p-3">
        <p className="line-clamp-2 break-words text-sm font-medium leading-snug text-[#202124] group-hover:underline dark:text-[#e8eaed]">{description}</p>
        <p className="mt-1.5 truncate text-xs leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]" title={sourceTitle}>
          {siteName}{sourceTitle && sourceTitle !== description && ` · ${sourceTitle}`}
        </p>
      </div>
    </>
  );

  return (
    <li className="min-w-0 overflow-hidden rounded-xl border border-[#dadce0] bg-white transition-shadow hover:shadow-[0_1px_4px_rgba(60,64,67,0.16)] dark:border-[#3c4043] dark:bg-[#202124] dark:hover:shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
      {sourceUrl ? (
        <a href={sourceUrl.href} target="_blank" rel="noopener noreferrer" className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#1a73e8] dark:focus-visible:outline-[#8ab4f8]">
          {content}
        </a>
      ) : content}
    </li>
  );
}

export function ImageResults({ request, data, error, summary, messages, labels }: SearchResultStatusProps & {
  data?: ImageSearchResponse;
  messages: ImageMessages;
}) {
  return (
    <div className="w-full min-w-0 max-w-[1600px] px-4 py-4 sm:pl-[172px] sm:pr-8 sm:py-6">
      {!request.query && <p>{messages.prompt}</p>}
      <SearchResultStatus error={error} summary={summary} labels={labels} />
      {data && (
        <>
          {data.results.length ? (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {data.results.map(result => <ImageCard key={result.id} result={result} messages={messages} />)}
            </ul>
          ) : (
            <EmptySearchResults request={request} mode="images" labels={labels}>
              {request.page > 1 ? messages.empty_page : messages.empty}
            </EmptySearchResults>
          )}
          <SearchPagination request={request} data={data} mode="images" />
        </>
      )}
    </div>
  );
}
