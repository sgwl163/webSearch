'use client';

import type { ReactNode } from 'react';
import { isSearchClick, searchClickPath, type SearchClick } from '@/api/webSearch/click';

interface ResultLinkProps {
  href: string;
  className: string;
  title?: string;
  children: ReactNode;
  searchId?: string;
  documentId: string;
  source: SearchClick['source'];
  position: number;
}

export function ResultLink({ href, className, title, children, searchId, documentId, source, position }: ResultLinkProps) {
  function reportClick() {
    const click = { searchId, documentId, source, position };
    if (!isSearchClick(click)) return;

    void fetch(searchClickPath, {
      method: 'POST',
      mode: 'same-origin',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(click),
    }).catch(() => {});
  }

  return (
    <a
      href={href}
      title={title}
      className={className}
      onClick={event => { if (event.button === 0) reportClick(); }}
      onAuxClick={event => { if (event.button === 1) reportClick(); }}
    >
      {children}
    </a>
  );
}
