'use client';

import { useState } from 'react';

export function SiteLogo({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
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
      <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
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
    <span
      aria-hidden
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700"
    >
      {Array.from(name)[0] || '?'}
    </span>
  );
}
