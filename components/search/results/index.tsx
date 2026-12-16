import type { SearchRequest, SearchResponse } from '@/api/webSearch';
import { ScrollableHeader } from "./ScrollableHeader";
import { NavigationTabs } from "./NavigationTabs";
import { SearchContent, Recommendations } from "./SearchContent";

export default function SearchResultsPage({ request, data, error }: { request: SearchRequest; data?: SearchResponse; error?: string }) {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#202124] text-[#4d5156] dark:text-[#bdc1c6] font-sans">
      <ScrollableHeader key={request.query} query={request.query} terms={data?.relatedSearches ?? []} />
      <NavigationTabs />
      <main className="flex flex-col lg:flex-row items-start w-full">
        <SearchContent request={request} data={data} error={error} />
        <Recommendations items={data?.recommendations ?? []} searchId={data?.searchId} />
      </main>

      <footer className="mt-auto bg-[#f2f2f2] dark:bg-[#171717] border-t border-[#ebebeb] dark:border-[#3c4043] py-4">
        <div className="px-4 sm:px-8 text-xs text-[#70757a] dark:text-[#9aa0a6] flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-end">
          <span>京公网安备11010802047360号</span>
          <span>京ICP备10036305号-7</span>
          <span>增值电信业务经营许可证：合字B2-20090007</span>
        </div>
      </footer>
    </div>
  );
}
