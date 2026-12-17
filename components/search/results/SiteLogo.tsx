'use client';

import { useState } from 'react';

export function SiteLogo({ src, name, size = 'sm' }: { src?: string; name: string; size?: 'sm' | 'lg' }) {
  const [failed, setFailed] = useState(false);
  const classes = `flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700 ${size === 'lg' ? 'size-14 text-2xl' : 'size-6 text-xs'}`;
  let safeSrc: string | null = null;

  try {
    const url = new URL(src ?? '');
    if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) {
      safeSrc = url.href;
    }
  } catch {
    // Invalid or missing logo URLs use the site name fallback.
  }

  if (safeSrc && !failed) {
    return (
      <span className={classes}>
        {/* Direct loading avoids configuring arbitrary site hosts in Next's image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={safeSrc}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      </span>
    );
  }

  return (
    <span aria-hidden className={classes}>
      {Array.from(name)[0] || '?'}
    </span>
  );
}
