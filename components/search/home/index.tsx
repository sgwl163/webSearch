import { Suspense } from 'react';
import { connection } from 'next/server';
import { Grip } from 'lucide-react';
import { getHotTerms } from '@/api/webSearch';
import { AccountLink } from '@/components/account/AccountLink';
import { BrandLogo } from '@/components/search/BrandLogo';
import { HotTerms } from '@/components/search/HotTerms';
import Link from 'next/link';
import { getLocale } from '@/app/i18n';
import { SearchArea, SettingsMenu, LanguageSwitch } from './interactions';

// 顶部导航组件
async function Header() {
  const { messages: { header } } = await getLocale();

  return (
    <header className="flex justify-end items-center p-3 sm:p-4 space-x-3 sm:space-x-4 text-sm text-gray-700 dark:text-gray-300 w-full">
      <Link href="#" className="hover:underline hidden sm:block">{header.images}</Link>
      <button
        aria-label={header.apps}
        className="p-2 hover:bg-gray-100 dark:hover:bg-[#303134] rounded-full transition-colors"
      >
        <Grip className="w-5 h-5 text-gray-600 dark:text-gray-300" />
      </button>
      <AccountLink />
    </header>
  );
};

async function Footer() {
  const { messages: { footer } } = await getLocale();
  return (
    <footer className="bg-[#f2f2f2] dark:bg-[#171717] text-[#70757a] dark:text-[#9aa0a6] text-[13px] w-full mt-auto">
      <div className="px-4 sm:px-8 py-3 border-b border-[#dadce0] dark:border-[#3c4043]">
        {footer.country}
      </div>
      <div className="flex flex-col md:flex-row justify-between px-4 sm:px-8 py-3 space-y-3 md:space-y-0">
        <div className="flex flex-wrap justify-center md:justify-start gap-x-4 sm:gap-x-6 gap-y-2">
          <Link href="#" className="hover:underline">{footer.about}</Link>
          <Link href="/ads" className="hover:underline">{footer.ads}</Link>
          <Link href="/ads#apply" className="hover:underline">{footer.business}</Link>
          <Link href="#" className="hover:underline">{footer.how_it_works}</Link>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-4 sm:gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:underline">{footer.privacy}</Link>
          <Link href="#" className="hover:underline">{footer.terms}</Link>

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
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#202124] text-[#4d5156] dark:text-[#bdc1c6] font-sans transition-colors duration-200">
      <Header />

      <main className="flex-1 flex flex-col items-center pt-10 sm:pt-20 px-4 w-full relative">
        <div className="mb-6 sm:mb-8">
          <BrandLogo />
        </div>
        <SearchArea />

        <LanguageSwitch />
        <Suspense fallback={null}>
          <HomeHotTerms />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
