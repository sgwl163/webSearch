"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Sparkles, Grip, Mic, Search } from "lucide-react";
import { site } from "@/config/Site";
import { useSearchStore } from "@/store";

/**
 * 官网首页 —— 「快搜一下」自有品牌
 *
 * 区块（按需求裁剪）：
 *  1. 顶部导航栏：品牌 Logo + 主菜单 + 帐号入口
 *  2. Hero 主视觉：品牌大字 Logo + slogan + 副标题 + 数据
 *  3. 搜索入口：药丸搜索框 + 搜索按钮 + AI 模式入口 + 语言切换
 *
 * 视觉严格遵循 UI-DESIGN.md：Google 搜索复刻风，
 * 中性灰阶为主、蓝色作强调、成对给出浅色/深色值。
 */

/* ------------------------------------------------------------------ */
/* 品牌标识：逐字母染色，延续项目既有的文字 Logo 方案                    */
/* ------------------------------------------------------------------ */

const BrandLogo = ({ size = "lg" }: { size?: "sm" | "lg" }) => {
  const isLarge = size === "lg";

  const letters = [
    { char: "快", color: "#4285f4" },
    { char: "搜", color: "#ea4335" },
    { char: "一", color: "#fbbc05" },
    { char: "下", color: "#4285f4" },
  ];

  const first = "text-5xl sm:text-[4.5rem]";
  const rest = "text-4xl sm:text-[3.25rem]";
  const compactFirst = "text-[1.75rem]";
  const compactRest = "text-[1.5rem]";

  return (
    <span
      className={`select-none font-medium tracking-tighter items-end ${
        isLarge ? "flex justify-center" : "flex"
      }`}
      aria-label={site.siteName}
    >
      {letters.map((letter, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          style={{ color: letter.color }}
          className={`leading-[0.8] ${
            isLarge
              ? idx === 0
                ? first
                : rest
              : idx === 0
                ? compactFirst
                : compactRest
          }`}
        >
          {letter.char}
        </span>
      ))}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* 顶部导航栏                                                          */
/* ------------------------------------------------------------------ */

const SiteHeader = () => {
  const { t } = useTranslation();

  const navLinks = [
    { key: "home", label: t("nav.home"), href: "/index" },
    { key: "search", label: t("nav.search"), href: "/search" },
    { key: "ai", label: t("nav.ai"), href: "/ai" },
  ];

  return (
    <header
      suppressHydrationWarning
      className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#202124]/95 backdrop-blur border-b border-[#ebebeb] dark:border-[#3c4043]"
    >
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center px-4 sm:px-8">
        {/* 品牌 */}
        <Link href="/index" className="mr-6 shrink-0 sm:mr-10">
          <BrandLogo size="sm" />
        </Link>

        {/* 主菜单 */}
        <nav className="hidden sm:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = link.key === "home";
            return (
              <Link
                key={link.key}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "text-[#1a73e8] dark:text-[#8ab4f8] font-medium bg-[#e8f0fe] dark:bg-[rgba(138,180,248,0.12)]"
                    : "text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#303134]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* 右侧工具区 */}
        <div className="ml-auto flex items-center space-x-2 sm:space-x-3">
          <button
            type="button"
            aria-label={t("header.apps")}
            className="hidden sm:flex rounded-full p-2 transition-colors hover:bg-[#f1f3f4] dark:hover:bg-[#303134]"
          >
            <Grip className="h-5 w-5 text-[#5f6368] dark:text-[#9aa0a6]" />
          </button>
          <Link
            href="/user"
            aria-label={t("nav.account")}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] font-semibold text-white transition-all hover:ring-2 hover:ring-[#1a73e8] ring-offset-2 dark:ring-offset-[#202124]"
          >
            A
          </Link>
        </div>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* 搜索入口（药丸搜索框 + 按钮 + AI 模式）                              */
/* ------------------------------------------------------------------ */

const SearchEntry = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { addHistory } = useSearchStore();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = keyword.trim();
    if (!term) return;
    addHistory(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div suppressHydrationWarning className="w-full max-w-[640px]">
      <form
        id="site-search-form"
        onSubmit={submit}
        action="/search"
        method="get"
        role="search"
        className={`flex h-12 w-full items-center rounded-full bg-white px-4 transition-all dark:bg-[#303134] sm:h-[52px] ${
          isFocused
            ? "border border-transparent shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)]"
            : "border border-[#dfe1e5] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] hover:border-transparent dark:border-[#5f6368] dark:hover:shadow-[0_1px_6px_rgba(0,0,0,0.5)]"
        }`}
      >
        <Search className="mr-3 h-5 w-5 shrink-0 text-[#9aa0a6]" />
        <label htmlFor="site-search" className="sr-only">
          {t("index.search_placeholder")}
        </label>
        <input
          id="site-search"
          type="search"
          name="q"
          autoComplete="off"
          placeholder={t("index.search_placeholder")}
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="min-w-0 flex-1 bg-transparent text-base text-[#202124] outline-none placeholder:text-[#70757a] dark:text-[#e8eaed] dark:placeholder:text-[#9aa0a6] [&::-webkit-search-cancel-button]:hidden"
        />
        <Mic
          aria-hidden="true"
          className="ml-2 h-5 w-5 shrink-0 cursor-pointer text-[#4285f4] transition-transform hover:scale-110"
        />
      </form>

      {/* 搜索按钮（无 JS 时表单仍可提交；有 JS 时走 addHistory + 客户端跳转） */}
      <button
        type="submit"
        form="site-search-form"
        onClick={() => {
          const term = keyword.trim();
          if (!term) return;
          addHistory(term);
          router.push(`/search?q=${encodeURIComponent(term)}`);
        }}
        className="mx-auto mt-6 block rounded border border-[#f8f9fa] bg-[#f8f9fa] px-5 py-2.5 text-sm text-[#3c4043] transition-all hover:border-[#dadce0] focus:outline-none focus:ring-1 focus:ring-[#1a73e8] dark:border-[#303134] dark:bg-[#303134] dark:text-[#e8eaed] dark:hover:border-[#5f6368]"
      >
        {t("index.search_button")}
      </button>

      {/* AI 模式入口 */}
      <div className="mt-8 flex flex-col items-center gap-1">
        <Link
          href="/ai"
          className="inline-flex items-center space-x-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-[#1a73e8] transition-colors hover:bg-[#e8f0fe] dark:text-[#8ab4f8] dark:hover:bg-[rgba(138,180,248,0.08)]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{t("index.ai_entry")}</span>
        </Link>
        <p className="text-xs text-[#70757a] dark:text-[#9aa0a6]">
          {t("index.ai_hint")}
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 数据展示                                                            */
/* ------------------------------------------------------------------ */

const HeroStats = () => {
  const { t } = useTranslation();

  const stats = [
    { value: "12.6 亿+", label: t("index.stat_indexed") },
    { value: "3,800 万+", label: t("index.stat_queries") },
    { value: "0.2s", label: t("index.stat_latency") },
  ];

  return (
    <dl className="mt-16 flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-0">
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className={`flex flex-col items-center px-0 sm:px-12 ${
            idx > 0
              ? "sm:border-l sm:border-[#ebebeb] dark:sm:border-[#3c4043]"
              : ""
          }`}
        >
          <dd className="text-2xl font-medium tabular-nums text-[#202124] dark:text-[#e8eaed] sm:text-3xl">
            {stat.value}
          </dd>
          <dt className="mt-1 text-sm text-[#70757a] dark:text-[#9aa0a6]">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
};

/* ------------------------------------------------------------------ */
/* 语言切换                                                            */
/* ------------------------------------------------------------------ */

/** 从 cookie 读取当前语言；SSR 无 document 时返回空串，避免水合不一致。 */
const readLanguageCookie = (): string => {
  if (typeof document === "undefined") return "";
  const matched = document.cookie.match(/(?:^|;\s*)i18next=([^;]+)/);
  return matched ? decodeURIComponent(matched[1]) : "";
};

const LanguageSwitch = () => {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  // 惰性初始化：语言是服务端/客户端都可读的外部值，无需 effect 同步
  const [activeLng, setActiveLng] = useState(readLanguageCookie);

  const languages = [
    { code: "zh-CN", label: "中文(简体)" },
    { code: "zh-TW", label: "繁體中文" },
    { code: "en", label: "English" },
  ];

  const handleLanguageChange = (code: string) => {
    // i18next 已配置 caches: ["cookie"]，会自行写入 i18next cookie
    i18n.changeLanguage(code);
    setActiveLng(code);
    router.refresh();
  };

  return (
    <div
      suppressHydrationWarning
      className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 px-4 text-[13px] text-[#70757a] dark:text-[#9aa0a6]"
    >
      <span>{t("language_switch.offered_in")}</span>
      {languages.map((lng) => (
        <button
          key={lng.code}
          type="button"
          onClick={() => handleLanguageChange(lng.code)}
          className={`hover:underline ${
            activeLng === lng.code
              ? "font-medium text-[#4d5156] dark:text-[#bdc1c6]"
              : "text-[#1a0dab] dark:text-[#8ab4f8]"
          }`}
        >
          {lng.label}
        </button>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 页面                                                                */
/* ------------------------------------------------------------------ */

export default function IndexLandingPage() {
  const { t } = useTranslation();

  return (
    <div
      suppressHydrationWarning
      className="flex min-h-screen flex-col bg-white font-sans text-[#4d5156] transition-colors duration-200 dark:bg-[#202124] dark:text-[#bdc1c6]"
    >
      <SiteHeader />

      <main className="flex flex-1 flex-col items-center px-4 pt-16 sm:pt-24">
        {/* Hero 主视觉 */}
        <section className="flex w-full flex-col items-center text-center">
          <BrandLogo size="lg" />

          <h1 className="mt-8 max-w-[720px] text-2xl font-medium text-[#202124] dark:text-[#e8eaed] sm:text-3xl">
            {t("index.tagline")}
          </h1>
          <p className="mt-4 max-w-[600px] text-sm text-[#4d5156] dark:text-[#bdc1c6] sm:text-base">
            {t("index.subtitle")}
          </p>

          <div className="mt-10 flex w-full justify-center sm:mt-12">
            <SearchEntry />
          </div>

          <p className="mt-10 text-xs text-[#70757a] dark:text-[#9aa0a6]">
            {t("index.trademark")}
          </p>
        </section>

        {/* 数据展示 */}
        <HeroStats />

        {/* 关于（页脚上方的简短说明，非独立特性区块） */}
        <section className="mt-16 mb-4 max-w-[600px] text-center">
          <h2 className="text-base font-medium text-[#202124] dark:text-[#e8eaed]">
            {t("index.about_title")}
          </h2>
          <p className="mt-2 text-sm text-[#70757a] dark:text-[#9aa0a6]">
            {t("index.about_desc")}
          </p>
        </section>

        <LanguageSwitch />
      </main>

      {/* 版权条 */}
      <footer
        suppressHydrationWarning
        className="w-full border-t border-[#ebebeb] bg-[#f2f2f2] px-4 py-4 dark:border-[#3c4043] dark:bg-[#171717] sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-2 text-xs text-[#70757a] dark:text-[#9aa0a6] sm:flex-row sm:justify-between">
          <span>{site.siteCopyRight}</span>
          <span>{site.siteIcp}</span>
        </div>
      </footer>
    </div>
  );
}
