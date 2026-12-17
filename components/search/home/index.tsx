import { Suspense } from 'react';
import { connection } from 'next/server';
import { Grip } from 'lucide-react';
import { getHotTerms } from '@/api/webSearch';
import { AccountLink } from '@/components/account/AccountLink';
import { BrandLogo } from '@/components/search/BrandLogo';
import { HotTerms } from '@/components/search/HotTerms';
import Link from 'next/link';
import { getLocale } from '@/app/i18n';
import { searchHref } from '@/lib/searchUrl';
import { SearchArea, SettingsMenu, LanguageSwitch } from './interactions';

// 顶部导航组件
async function Header() {
  const { messages: { header } } = await getLocale();

  return (
    <header className="flex h-14 w-full items-center justify-end gap-5 px-4 text-sm text-[#202124] dark:text-[#e8eaed] sm:px-8">
      <span className="hidden cursor-default sm:inline">{header.gmail}</span>
      <Link href={searchHref({ query: '' }, 'images')} className="hover:underline">{header.images}</Link>
      <span className="rounded-full p-2 text-[#5f6368] dark:text-[#bdc1c6]" role="img" aria-label={header.apps} title={header.apps}>
        <Grip aria-hidden="true" className="h-5 w-5" />
      </span>
      <AccountLink compact />
    </header>
  );
};

async function Footer() {
  const { messages: { footer } } = await getLocale();
  return (
    <footer className="mt-auto w-full bg-[#f2f2f2] text-[13px] text-[#70757a] dark:bg-[#171717] dark:text-[#9aa0a6]">
      <div className="border-b border-[#dadce0] px-4 py-3 dark:border-[#3c4043] sm:px-8">
        {footer.country}
      </div>
      <div className="flex flex-col justify-between space-y-3 px-4 py-3 md:flex-row md:space-y-0 sm:px-8">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-start sm:gap-x-6">
          <Link href="/index" className="hover:underline">{footer.about}</Link>
          <Link href="/ads" className="hover:underline">{footer.ads}</Link>
          <Link href="/ads#apply" className="hover:underline">{footer.business}</Link>
          <span className="cursor-default">{footer.how_it_works}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-end sm:gap-x-6">
          <Link href="/privacy" className="hover:underline">{footer.privacy}</Link>
          <span className="cursor-default">{footer.terms}</span>
          <SettingsMenu />
        </div>
      </div>
    </footer>
  );
};

async function HomeHotTerms() {
  // 热词来自后台实时配置，不在构建时请求接口。
  await connection();
  return <HotTerms terms={getHotTerms()} />;
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-white font-sans text-[#4d5156] transition-colors duration-200 dark:bg-[#202124] dark:text-[#bdc1c6]">
      <Header />

      <main className="relative flex w-full flex-1 flex-col items-center px-4 pt-14 sm:pt-20">
        <div className="mb-7 sm:mb-9">
          <BrandLogo />
        </div>
        <SearchArea />

        <LanguageSwitch />
        <div className="w-full max-w-[720px]">
          <Suspense fallback={<div aria-hidden="true" className="h-28 sm:h-24" />}>
            <HomeHotTerms />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
