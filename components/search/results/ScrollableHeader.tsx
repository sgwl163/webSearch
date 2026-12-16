"use client";

import { SearchHeader } from "./SearchHeader";
import { useState, useEffect } from "react";

import { useSearchStore } from '@/store';

export const ScrollableHeader = ({ query, terms }: { query: string; terms: string[] }) => {
  const setIndexed = useSearchStore(state => state.setIndexed);
  useEffect(() => { setIndexed(terms); }, [terms, setIndexed]);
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
      <div className="h-29 sm:h-24 w-full shrink-0" />
      
      {/* 固定的头部 */}
      <div className={`fixed top-0 left-0 right-0 z-40 bg-white dark:bg-[#202124] transition-all duration-200 ${showBorder ? 'border-b border-gray-200 dark:border-[#3c4043]' : ''}`}>
        <SearchHeader initialQuery={query} isScrolled={isScrolled} />
      </div>
    </>
  );
};
