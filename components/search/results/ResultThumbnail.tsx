'use client';

import { useState } from 'react';

export function ResultThumbnail({ src, featured = false }: { src: string; featured?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  let safeSrc: string | null = null;
  try {
    const url = new URL(src);
    if (url.protocol === 'https:' && !url.username && !url.password) safeSrc = url.href;
  } catch {
    // Ignore malformed image URLs and keep the search result text visible.
  }

  if (!safeSrc || failed) return null;

  return (
    <div className={`relative shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-[#303134] ${featured ? 'w-28 aspect-[4/3] sm:w-44' : 'w-20 aspect-[4/3] sm:w-28'}`}>
      {/* Direct loading avoids allowing arbitrary crawler hosts through Next's image optimizer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={safeSrc}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
