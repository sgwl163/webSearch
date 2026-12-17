'use client';

import { ImageOff } from 'lucide-react';
import { useState } from 'react';

export function ResultThumbnail({ src, featured = false, variant = 'thumbnail' }: {
  src: string;
  featured?: boolean;
  variant?: 'thumbnail' | 'panel' | 'tile';
}) {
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

  const size = {
    thumbnail: featured ? 'aspect-[4/3] w-28 sm:w-44' : 'aspect-[4/3] w-20 sm:w-28',
    panel: 'aspect-[16/9] w-full rounded-2xl',
    tile: 'absolute inset-0',
  }[variant];

  return (
    <div className={`${variant === 'tile' ? '' : 'relative'} shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-[#303134] ${size}`}>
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

export function ImageSearchThumbnail({ src, alt, fallback }: { src: string | null; alt: string; fallback: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex aspect-[4/3] items-center justify-center bg-gray-100 dark:bg-[#303134]">
      {src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- Load the validated HTTPS URL directly.
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          ref={image => {
            // A cached failure can occur before React hydrates the image.
            if (image?.complete && image.naturalWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="flex flex-col items-center gap-2 px-2 text-center text-xs text-[#5f6368] dark:text-[#bdc1c6]">
          <ImageOff aria-hidden="true" className="size-5" />
          {fallback}
        </span>
      )}
    </div>
  );
}
