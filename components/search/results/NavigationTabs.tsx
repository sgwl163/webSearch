"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { searchPeriods } from '@/api/webSearch';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';

export function NavigationTabs() {
  const pathname = usePathname();
  const params = useSearchParams();
  const query = params.get('q') ?? '';
  const site = params.get('site') ?? '';
  const period = params.get('period') ?? '';
  const [open, setOpen] = useState(false);
  const filterId = useId();

  const queryParams = new URLSearchParams(params.toString());
  const searchHref = `/search?${queryParams.toString()}`;
  const aiHref = `/ai?${queryParams.toString()}`;
  const tabs = ['全部', '购物', '图片', '视频', '新闻', '短视频'];

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 sm:pl-[172px] sm:pr-8 border-b border-gray-200 dark:border-[#3c4043] relative z-10 bg-white dark:bg-[#202124]">
      <Link href={aiHref} className={`py-3 text-sm font-medium ${pathname === '/ai' ? 'text-[#1a73e8] dark:text-[#8ab4f8] border-b-2 border-current' : ''}`}>
        AI 模式
      </Link>
      {tabs.map((tab, index) => (
        <Link key={tab} href={searchHref} aria-current={index === 0 && pathname === '/search' ? 'page' : undefined} className={`py-3 text-sm font-medium ${index === 0 && pathname === '/search' ? 'text-[#1a73e8] dark:text-[#8ab4f8] border-b-2 border-current' : ''}`}>
          {tab}
        </Link>
      ))}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={<Button variant="ghost" />}
          aria-label={site || period ? '工具，已启用筛选' : '工具'}
          className={site || period ? 'text-[#1a73e8] dark:text-[#8ab4f8]' : undefined}
        >
          工具
          <ChevronDown aria-hidden="true" className="size-3" />
        </PopoverTrigger>
        <PopoverContent sideOffset={10}>
          <PopoverTitle className="sr-only">搜索筛选</PopoverTitle>
          <form key={`${site}:${period}`} action="/search" method="get">
            <input type="hidden" name="q" value={query} />
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 p-3">
              <label htmlFor={`${filterId}-period`}>时间</label>
              <select
                id={`${filterId}-period`}
                name="period"
                defaultValue={period}
                className="h-8 min-w-0 rounded-md border border-input bg-popover px-2 focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <option value="">时间不限</option>
                {Object.entries(searchPeriods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <label htmlFor={`${filterId}-site`}>站点</label>
              <input
                id={`${filterId}-site`}
                type="text"
                name="site"
                defaultValue={site}
                placeholder="example.com"
                maxLength={253}
                className="h-8 min-w-0 rounded-md border border-input bg-transparent px-2 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
              />
            </div>
            <div className="flex items-center gap-3 border-t px-3 py-2">
              {(site || period) && (
                <Link
                  href={`/search?${new URLSearchParams({ q: query })}`}
                  onNavigate={() => setOpen(false)}
                  className="text-[#1a73e8] hover:underline dark:text-[#8ab4f8]"
                >
                  清除筛选
                </Link>
              )}
              <Button type="submit" variant="secondary" className="ml-auto">筛选</Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
