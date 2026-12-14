"use client";

import { SearchHeader } from "@/components/search/results/SearchHeader";
import { NavigationTabs } from "@/components/search/results/NavigationTabs";
import { KnowledgePanel } from "@/components/search/results/KnowledgePanel";
import { useState, useEffect } from "react";
import { AIContent } from "./AIContent";

const ScrollableHeader = ({ query }: { query: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBorder, setShowBorder] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // 滚动大于 10px 时头部边距开始变动变小
          setIsScrolled(window.scrollY > 10);
          // 滚动大于 55px 时（约等于工具行被覆盖的高度），显示底部边框
          setShowBorder(window.scrollY > 55);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    // 使用 passive: true 提升滚动性能
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 占位元素，保持原始高度，防止 fixed 定位脱离文档流导致页面跳动 */}
      <div className="h-[116px] sm:h-[96px] w-full flex-shrink-0" />
      
      {/* 固定的头部 */}
      <div className={`fixed top-0 left-0 right-0 z-40 bg-white dark:bg-[#202124] transition-all duration-200 ${showBorder ? 'border-b border-gray-200 dark:border-[#3c4043]' : ''}`}>
        <SearchHeader initialQuery={query} isScrolled={isScrolled} />
      </div>
    </>
  );
};

export default function AIPage({ query }: { query: string }) {
  return (
    <div suppressHydrationWarning className="flex flex-col min-h-screen bg-white dark:bg-[#202124] text-[#4d5156] dark:text-[#bdc1c6] font-sans">
      <ScrollableHeader query={query} />
      <NavigationTabs />
      <div className="flex items-start w-full">
        <AIContent query={query} />
        {/* 保留 KnowledgePanel，或者在 AI 模式下移除它。暂时保留 */}
        <KnowledgePanel query={query} />
      </div>
      
      {/* 底部 Footer */}
      <div className="mt-auto bg-[#f2f2f2] dark:bg-[#171717] border-t border-[#ebebeb] dark:border-[#3c4043] py-4">
        <div className="px-4 sm:px-8 text-xs text-[#70757a] dark:text-[#9aa0a6] flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-end">
          <span>京公网安备11010802047360号</span>
          <span>京ICP备10036305号-7</span>
          <span>增值电信业务经营许可证：合字B2-20090007</span>
        </div>
      </div>
    </div>
  );
}