import Link from 'next/link';
import { maxSearchPage, type SearchRequest } from '@/api/webSearch';
import { searchHref, type SearchMode } from '@/lib/searchUrl';

export function SearchPagination({ request, data, mode = 'web' }: {
  request: SearchRequest;
  data: { total: number; pageSize: number; hasMore: boolean };
  mode?: SearchMode;
}) {
  const { page } = request;
  if (page === 1 && !data.hasMore) return null;
  const totalPages = Math.min(maxSearchPage, Math.ceil(data.total / data.pageSize));
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index);
  const pageHref = (number: number) => searchHref({ ...request, page: number }, mode);

  return (
    <nav aria-label="搜索结果分页" className="mt-8 mb-12 flex flex-wrap items-center gap-2 text-[#1a0dab] dark:text-[#8ab4f8]">
      {page > 1 && <Link prefetch={false} href={pageHref(page - 1)} className="min-h-10 min-w-10 rounded-full px-3 py-2 text-sm hover:bg-[#f1f3f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:hover:bg-[#303134] dark:focus-visible:outline-[#8ab4f8]">上一页</Link>}
      {pages.map(number => number === page ? (
        <span key={number} aria-current="page" className="grid size-10 place-items-center rounded-full bg-[#e8f0fe] text-sm font-medium text-[#174ea6] dark:bg-[#394457] dark:text-[#d2e3fc]">{number}</span>
      ) : (
        <Link key={number} prefetch={false} href={pageHref(number)} className="grid size-10 place-items-center rounded-full text-sm hover:bg-[#f1f3f4] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:hover:bg-[#303134] dark:focus-visible:outline-[#8ab4f8]">{number}</Link>
      ))}
      {data.hasMore && page < maxSearchPage && <Link prefetch={false} href={pageHref(page + 1)} className="min-h-10 min-w-10 rounded-full px-3 py-2 text-sm hover:bg-[#f1f3f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:hover:bg-[#303134] dark:focus-visible:outline-[#8ab4f8]">下一页</Link>}
    </nav>
  );
}
