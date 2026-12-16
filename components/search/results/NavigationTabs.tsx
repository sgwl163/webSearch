"use client";

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { searchPeriods, type SearchPeriod } from '@/api/webSearch';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTitle } from '@/components/ui/popover';

const periodOptions = [['', '时间不限'], ...Object.entries(searchPeriods)];
const menuPanel = 'max-h-(--available-height) max-w-(--available-width) overflow-y-auto rounded-lg border bg-popover py-1.5 text-sm text-popover-foreground shadow-md outline-none';
const menuRow = 'min-h-9 cursor-pointer gap-2 px-3 data-highlighted:bg-accent data-popup-open:bg-accent';

const compactQuery = '(width < 40rem)';

function subscribeToWidth(notify: () => void) {
  const media = window.matchMedia(compactQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

function PeriodMenu({ period, onSelect }: { period: SearchPeriod | ''; onSelect: (value: string) => void }) {
  const compact = useSyncExternalStore(subscribeToWidth, () => window.matchMedia(compactQuery).matches, () => false);
  const [expanded, setExpanded] = useState(false);
  const title = period ? searchPeriods[period] : '时间不限';
  const choices = (
    <DropdownMenuRadioGroup value={period} aria-label="时间范围">
      {periodOptions.map(([value, label]) => (
        <DropdownMenuRadioItem
          key={value}
          value={value}
          onClick={() => onSelect(value)}
          closeOnClick
          className={`${menuRow} max-sm:min-h-10 max-sm:pl-6 data-checked:bg-[#d2e3fc] data-checked:text-[#174ea6] dark:data-checked:bg-[#394457] dark:data-checked:text-[#d2e3fc]`}
        >
          {label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );

  if (compact) {
    return (
      <>
        <DropdownMenuItem className={menuRow} closeOnClick={false} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {title}
          <ChevronDown aria-hidden="true" className={`ml-auto size-4 ${expanded ? 'rotate-180' : ''}`} />
        </DropdownMenuItem>
        {expanded && choices}
      </>
    );
  }

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className={menuRow}>{title}</DropdownMenuSubTrigger>
      <DropdownMenuSubContent sideOffset={0} alignOffset={-7} className={`${menuPanel} w-40`}>
        {choices}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export function NavigationTabs({ summary }: { summary?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get('q') ?? '';
  const site = params.get('site') ?? '';
  const rawPeriod = params.get('period')?.trim() ?? '';
  const period = Object.hasOwn(searchPeriods, rawPeriod) ? rawPeriod as SearchPeriod : '';
  const [siteOpen, setSiteOpen] = useState(false);
  const toolsRef = useRef<HTMLButtonElement>(null);
  const siteId = useId();

  function applyPeriod(value: string) {
    const filters = new URLSearchParams({ q: query });
    if (site) filters.set('site', site);
    if (value) filters.set('period', value);
    router.push(`/search?${filters}`);
  }

  const queryParams = new URLSearchParams(params.toString());
  const searchHref = `/search?${queryParams.toString()}`;
  const aiHref = `/ai?${queryParams.toString()}`;
  const tabs = ['全部', '购物', '图片', '视频', '新闻', '短视频'];

  return (
    <div className="relative z-10 flex items-center gap-2 border-b border-gray-200 bg-white px-4 sm:gap-6 sm:pl-[172px] sm:pr-8 dark:border-[#3c4043] dark:bg-[#202124]">
      <nav aria-label="搜索分类" className="flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap text-sm font-medium [scrollbar-width:none] sm:gap-6 [&>a]:shrink-0 [&>a]:py-3 [&>a]:focus-visible:-outline-offset-2 [&::-webkit-scrollbar]:hidden">
        <Link href={aiHref} aria-current={pathname === '/ai' ? 'page' : undefined} className={pathname === '/ai' ? 'border-b-2 border-current text-[#1a73e8] dark:text-[#8ab4f8]' : undefined}>
          AI 模式
        </Link>
        {tabs.map((tab, index) => (
          <Link key={tab} href={searchHref} aria-current={index === 0 && pathname === '/search' ? 'page' : undefined} className={index === 0 && pathname === '/search' ? 'border-b-2 border-current text-[#1a73e8] dark:text-[#8ab4f8]' : undefined}>
            {tab}
          </Link>
        ))}
      </nav>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          ref={toolsRef}
          render={<Button variant="ghost" />}
          aria-label={site || period ? '工具，已启用筛选' : '工具'}
          className={site || period ? 'text-[#1a73e8] dark:text-[#8ab4f8]' : undefined}
        >
          工具
          <ChevronDown aria-hidden="true" className="size-3" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          sideOffset={10}
          className={`${menuPanel} w-60`}
          finalFocus={() => !siteOpen}
        >
          <PeriodMenu period={period} onSelect={applyPeriod} />
          <DropdownMenuItem onClick={() => setSiteOpen(true)} className={menuRow}>
            站点筛选
            {site && <span className="ml-auto truncate text-xs text-muted-foreground">{site}</span>}
          </DropdownMenuItem>
          {(site || period) && (
            <DropdownMenuItem
              render={<Link href={`/search?${new URLSearchParams({ q: query })}`} prefetch={false} />}
              className={menuRow}
            >
              清除筛选
            </DropdownMenuItem>
          )}
          {summary && (
            <>
              <DropdownMenuSeparator className="bg-border" />
              <p className="px-3 py-2 text-xs leading-relaxed text-muted-foreground">{summary}</p>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <Popover open={siteOpen} onOpenChange={setSiteOpen}>
        <PopoverContent anchor={toolsRef} finalFocus={toolsRef} sideOffset={10}>
          <PopoverTitle className="px-3 pt-3 font-medium">站点筛选</PopoverTitle>
          <form key={site} action="/search" method="get" className="flex flex-col gap-3 p-3">
            <input type="hidden" name="q" value={query} />
            {period && <input type="hidden" name="period" value={period} />}
            <label className="sr-only" htmlFor={siteId}>站点域名</label>
            <input
              id={siteId}
              name="site"
              defaultValue={site}
              placeholder="example.com"
              maxLength={253}
              className="h-8 min-w-0 rounded-md border border-input bg-transparent px-2 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            />
            <Button type="submit" variant="secondary" className="self-end">筛选</Button>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
