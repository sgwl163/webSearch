'use client';

import Image from 'next/image';
import { BadgeCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { reportAdsEvent, type SponsoredAd } from '@/api/webSearch/ads';

function Asset({ src, icon = false, brand }: { src?: string; icon?: boolean; brand: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return icon ? <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-900">{Array.from(brand)[0]}</span> : null;
  return <Image src={src} unoptimized alt="" referrerPolicy="no-referrer" width={icon ? 32 : 320} height={icon ? 32 : 180}
    onError={() => setFailed(true)} onLoad={event => {
      const { naturalWidth, naturalHeight } = event.currentTarget;
      if (Math.min(naturalWidth, naturalHeight) < 16 || Math.max(naturalWidth, naturalHeight) > 4096) setFailed(true);
    }} className={icon ? 'size-8 shrink-0 rounded-full object-contain' : 'my-3 aspect-video w-full rounded-lg object-cover'} />;
}

export function SponsoredCard({ ad }: { ad: SponsoredAd }) {
  const { t } = useTranslation();
  const container = useRef<HTMLElement>(null);
  const clicked = useRef(false);
  const token = ad.token;

  useEffect(() => {
    const element = container.current;
    if (!token || !element || !('IntersectionObserver' in window)) return;
    let timer: number | undefined;
    let visible = false;
    let reported = false;
    function cancel() {
      window.clearTimeout(timer);
      timer = undefined;
    }
    function update() {
      if (!visible || document.visibilityState !== 'visible') return cancel();
      if (timer !== undefined || reported) return;
      timer = window.setTimeout(() => {
        if (document.visibilityState !== 'visible' || !visible || !token) return;
        reported = true;
        observer.disconnect();
        void reportAdsEvent({ token, type: 'impression' });
      }, 1000);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.5 && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0;
        update();
      }
    }, { threshold: [0, 0.5] });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => {
      cancel();
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [token]);

  function trackClick() {
    if (!token || clicked.current) return;
    clicked.current = true;
    void reportAdsEvent({ token, type: 'click' });
  }

  return <article ref={container} className="mb-6 rounded-2xl border border-slate-200 p-4 text-sm break-words dark:border-slate-700">
    <div className="flex items-center gap-2">
      <Asset key={ad.icon} src={ad.icon} icon brand={ad.brand} />
      <div className="min-w-0 grow">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-900 dark:text-white">
          <strong className="rounded border border-current px-1.5 text-xs">{t('promotion.label')}</strong>
          <span className="min-w-0 font-medium">{ad.brand}</span>
          {ad.official && <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-300"><BadgeCheck size={14} aria-hidden />{t('promotion.official')}</span>}
        </div>
        <p className="mt-1 text-xs" dir="ltr">{ad.host}</p>
      </div>
    </div>
    <a className="mt-3 block text-xl text-[#1a0dab] hover:underline dark:text-[#8ab4f8]" href={ad.url} rel="sponsored noopener noreferrer" target="_blank" onClick={trackClick} onAuxClick={event => { if (event.button === 1) trackClick(); }}>
      {ad.slot === 'side' && <Asset key={ad.image} src={ad.image} brand={ad.brand} />}
      {ad.title}
    </a>
    <p className="mt-1 leading-relaxed">{ad.description}</p>
    <details className="mt-3 text-xs leading-relaxed">
      <summary className="w-fit cursor-pointer hover:underline">{t('promotion.why')}</summary>
      <p className="mt-2">{t('promotion.explain')}</p>
    </details>
  </article>;
}
