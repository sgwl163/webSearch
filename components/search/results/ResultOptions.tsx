'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Copy, EllipsisVertical, Search } from 'lucide-react';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { searchHref } from '@/lib/searchUrl';

export function ResultOptions({ href, title, siteName, query, period, compact = false }: {
  href: string;
  title: string;
  siteName: string;
  query: string;
  period?: string;
  compact?: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const hostname = new URL(href).hostname;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(href);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  return (
    <Popover onOpenChange={() => setCopyStatus('idle')}>
      <PopoverTrigger
        aria-label={`关于此搜索结果：${title}`}
        title="关于此搜索结果"
        className={`grid shrink-0 place-items-center rounded-full text-[#70757a] hover:bg-[#f1f3f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] dark:text-[#9aa0a6] dark:hover:bg-[#303134] ${compact ? 'size-6' : 'size-8'}`}
      >
        <EllipsisVertical aria-hidden="true" className={compact ? 'size-3.5' : 'size-4'} />
      </PopoverTrigger>
      <PopoverContent className="w-80 rounded-2xl p-4" sideOffset={6}>
        <PopoverTitle className="mb-3 font-medium text-[#202124] dark:text-[#e8eaed]">关于此搜索结果</PopoverTitle>
        <p className="truncate text-sm">{siteName}</p>
        <input aria-label="来源链接" value={href} readOnly onFocus={event => event.target.select()}
          className="mt-1 w-full rounded border border-transparent bg-transparent py-1 text-xs text-[#5f6368] focus:border-[#1a73e8] focus:outline-none dark:text-[#9aa0a6]" />
        <div className="mt-3 border-t border-[#ebebeb] pt-2 dark:border-[#3c4043]">
          <button type="button" onClick={copyLink}
            className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2 text-left text-sm hover:bg-[#f1f3f4] focus-visible:outline-2 focus-visible:outline-[#1a73e8] dark:hover:bg-[#303134]">
            {copyStatus === 'copied' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            {copyStatus === 'copied' ? '已复制链接' : '复制链接'}
          </button>
          <Link href={searchHref({ query, site: hostname, period })} prefetch={false}
            className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm hover:bg-[#f1f3f4] focus-visible:outline-2 focus-visible:outline-[#1a73e8] dark:hover:bg-[#303134]">
            <Search aria-hidden="true" className="size-4" />
            在此站点内搜索
          </Link>
        </div>
        <p role="status" className="sr-only">{copyStatus === 'copied' ? '链接已复制到剪贴板' : ''}</p>
        {copyStatus === 'failed' && <p role="status" className="mt-2 text-xs">复制未成功，请选择上方链接手动复制。</p>}
      </PopoverContent>
    </Popover>
  );
}
