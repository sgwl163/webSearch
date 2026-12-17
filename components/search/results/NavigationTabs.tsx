"use client";

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { searchPeriods, type SearchPeriod, type SearchRequest } from '@/api/webSearch';
import type { SearchResultStatusProps } from './SearchResultStatus';
import { getSearchMode, searchHref, type SearchMode } from '@/lib/searchUrl';
import { useTranslation } from 'react-i18next';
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

interface NavigationTabsProps {
  summary?: string;
  request?: SearchRequest;
  labels?: SearchResultStatusProps['labels'];
}

export function NavigationTabs({ summary, request, labels }: NavigationTabsProps) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get('q') ?? '';
  const site = params.get('site') ?? '';
  const { t } = useTranslation();
  const mode = pathname === '/search' ? getSearchMode(params.get('type')) : 'web';
  const rawPeriod = params.get('period')?.trim() ?? '';
  const period = Object.hasOwn(searchPeriods, rawPeriod) ? rawPeriod as SearchPeriod : '';
  const filterSite = request?.site || site;
  const filterPeriod = request?.period || period;
  const activeLabels = labels ?? {
    site_filter: '仅搜',
    remove_filter: '移除',
    clear_filters: '清除筛选',
    broaden: '清除筛选并重搜',
    first_page: '返回第 1 页',
    retry: '重试',
    periods: searchPeriods,
  };
  const [siteOpen, setSiteOpen] = useState(false);
  const toolsRef = useRef<HTMLButtonElement>(null);
  const siteId = useId();

  function applyPeriod(value: string) {
    router.push(searchHref({ query, site: filterSite || undefined, period: value }, mode));
  }

  const filters = { query, site: filterSite || undefined, period: filterPeriod || undefined };
  const aiHref = searchHref(filters, 'web', '/ai');
  const tabs: { label: string; mode?: SearchMode }[] = [
    { label: '全部', mode: 'web' },
    { label: '购物' },
    { label: t('header.images'), mode: 'images' },
    { label: '视频' },
    { label: '新闻' },
    { label: '短视频' },
  ];
  const activeClass = 'text-black dark:text-[#8ab4f8]';
  const tabsAppearance = '[&>a]:border-b-2 [&>a]:border-transparent [&>a]:transition-colors [&>a[aria-current=page]]:border-black [&>a:hover]:text-[#1a73e8] [&>a:focus-visible]:outline [&>a:focus-visible]:outline-2 [&>a:focus-visible]:outline-offset-2 [&>a:focus-visible]:outline-[#1a73e8] dark:[&>a[aria-current=page]]:border-[#8ab4f8] dark:[&>a:hover]:text-[#8ab4f8] dark:[&>a:focus-visible]:outline-[#8ab4f8]';

  return (
    <div className="relative z-10 flex items-center gap-2 border-b border-gray-200 bg-white px-4 sm:gap-6 sm:pl-[172px] sm:pr-8 dark:border-[#3c4043] dark:bg-[#202124]">
      <nav aria-label="搜索分类" className={`flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap text-sm font-medium [scrollbar-width:none] sm:gap-6 [&>a]:shrink-0 [&>a]:py-3 [&>a]:focus-visible:-outline-offset-2 [&::-webkit-scrollbar]:hidden ${tabsAppearance}`}>
        <Link href={aiHref} prefetch={false} aria-current={pathname === '/ai' ? 'page' : undefined} className={`inline-flex items-center gap-1.5 ${pathname === '/ai' ? activeClass : ''}`}>
          <Sparkles aria-hidden="true" className="size-[18px] text-[#5285ff] dark:text-[#8ab4f8]" />
          AI 模式
        </Link>
        {tabs.map(tab => {
          const current = pathname === '/search' && tab.mode === mode;
          return (
            <Link key={tab.label} href={searchHref(filters, tab.mode)} prefetch={false} aria-current={current ? 'page' : undefined} className={current ? activeClass : undefined}>
              {tab.label}
            </Link>
          );
        })}
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger className="inline-flex shrink-0 items-center gap-1 border-b-2 border-transparent py-3 text-sm text-[#5f6368] hover:text-[#1a73e8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1a73e8] dark:text-[#9aa0a6] dark:hover:text-[#8ab4f8]">
            更多
            <ChevronDown aria-hidden="true" className="size-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={8} className={`${menuPanel} min-w-36`}>
            {['地图', '图书', '财经', '航班'].map(label => (
              <DropdownMenuItem key={label} disabled className={`${menuRow} cursor-default text-muted-foreground opacity-60`}>{label}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          ref={toolsRef}
          render={<Button variant="ghost" />}
          aria-label={filterSite || filterPeriod ? '工具，已启用筛选' : '工具'}
          className={filterSite || filterPeriod ? 'text-[#1a73e8] dark:text-[#8ab4f8]' : undefined}
        >
          工具
          <ChevronDown aria-hidden="true" className="size-3" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          sideOffset={10}
          className={`${menuPanel} w-60`}
          finalFocus={() => !siteOpen}
        >
          <PeriodMenu period={(filterPeriod || '') as SearchPeriod | ''} onSelect={applyPeriod} />
          <DropdownMenuItem onClick={() => setSiteOpen(true)} className={menuRow}>
            站点筛选
            {filterSite && <span className="ml-auto max-w-36 truncate text-xs text-muted-foreground">{filterSite}</span>}
          </DropdownMenuItem>
          {(filterSite || filterPeriod) && (
            <>
              <DropdownMenuSeparator className="bg-border" />
              {filterPeriod && (
                <DropdownMenuItem render={<Link href={searchHref({ query, site: filterSite }, mode)} prefetch={false} />} className={menuRow}>
                  <span>{activeLabels.periods[filterPeriod as SearchPeriod]}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{activeLabels.remove_filter}</span>
                </DropdownMenuItem>
              )}
              {filterSite && (
                <DropdownMenuItem render={<Link href={searchHref({ query, period: filterPeriod }, mode)} prefetch={false} />} className={menuRow}>
                  <span className="min-w-0 truncate">{activeLabels.site_filter} {filterSite}</span>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">{activeLabels.remove_filter}</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem render={<Link href={searchHref({ query }, mode)} prefetch={false} />} className={menuRow}>
                {activeLabels.clear_filters}
              </DropdownMenuItem>
            </>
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
          <form key={filterSite} action="/search" method="get" className="flex flex-col gap-3 p-3">
            <input type="hidden" name="q" value={query} />
            {mode === 'images' && <input type="hidden" name="type" value="images" />}

            {filterPeriod && <input type="hidden" name="period" value={filterPeriod} />}
            <label className="sr-only" htmlFor={siteId}>站点域名</label>
            <input
              id={siteId}
              name="site"
              defaultValue={filterSite}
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
