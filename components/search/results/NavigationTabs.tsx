"use client";

import { Sparkles, Check } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

export const NavigationTabs = () => {
  const tabs = ["全部", "购物", "图片", "视频", "新闻", "短视频"];
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [language, setLanguage] = useState(searchParams.get("lr") || "不限语言");
  const [time, setTime] = useState(searchParams.get("tbs") || "时间不限");
  const [resultType, setResultType] = useState(searchParams.get("nfpr") || "所有结果");

  const handleLanguageChange = (val: string) => {
    setLanguage(val);
    const params = new URLSearchParams(searchParams.toString());
    if (val !== "不限语言") params.set("lr", val);
    else params.delete("lr");
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleTimeChange = (val: string) => {
    setTime(val);
    const params = new URLSearchParams(searchParams.toString());
    if (val !== "时间不限") params.set("tbs", val);
    else params.delete("tbs");
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleResultTypeChange = (val: string) => {
    setResultType(val);
    const params = new URLSearchParams(searchParams.toString());
    if (val !== "所有结果") params.set("nfpr", val);
    else params.delete("nfpr");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center space-x-6 px-4 sm:pl-[172px] sm:pr-8 border-b border-gray-200 dark:border-[#3c4043] overflow-x-auto overflow-y-hidden relative z-10 bg-white dark:bg-[#202124] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <button 
        onClick={() => {
          const params = new URLSearchParams(searchParams.toString());
          router.push(`/ai?${params.toString()}`);
        }}
        className={`flex items-center space-x-1 py-3 text-sm font-medium whitespace-nowrap group relative ${
          pathname === '/ai' 
            ? "text-[#1a73e8] dark:text-[#8ab4f8]" 
            : "text-[#1f1f1f] dark:text-[#e8eaed] hover:text-gray-600"
        }`}
      >
        <Sparkles className={`w-4 h-4 ${pathname === '/ai' ? 'text-[#1a73e8] dark:text-[#8ab4f8]' : 'text-[#4285f4]'}`} />
        <span>AI 模式</span>
        {pathname === '/ai' && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1a73e8] dark:bg-[#8ab4f8] rounded-t-md"></div>
        )}
      </button>
      {tabs.map((tab, idx) => (
        <button 
          key={idx}
          onClick={() => {
            if (idx === 0) {
              const params = new URLSearchParams(searchParams.toString());
              router.push(`/search?${params.toString()}`);
            }
          }}
          className={`py-3 text-sm font-medium whitespace-nowrap relative ${
            idx === 0 && pathname === '/search'
              ? "text-[#1a73e8] dark:text-[#8ab4f8]" 
              : "text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#1f1f1f] dark:hover:text-[#e8eaed]"
          }`}
        >
          {tab}
          {idx === 0 && pathname === '/search' && (
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1a73e8] dark:bg-[#8ab4f8] rounded-t-md"></div>
          )}
        </button>
      ))}
      <button className="flex items-center space-x-1 py-3 text-sm text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#1f1f1f] dark:hover:text-[#e8eaed] font-medium whitespace-nowrap">
        <span>更多</span>
        <svg focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" className="w-2 h-2 fill-current opacity-70"><path d="M1.5 2.5l2 2 2-2z"></path></svg>
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center space-x-1 py-3 text-sm text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#1f1f1f] dark:hover:text-[#e8eaed] font-medium whitespace-nowrap ml-2 outline-none">
            <span>工具</span>
            <svg focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" className="w-2 h-2 fill-current opacity-70"><path d="M1.5 2.5l2 2 2-2z"></path></svg>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48 bg-white dark:bg-[#202124] border-gray-200 dark:border-[#3c4043] shadow-md rounded-lg p-1 text-[#202124] dark:text-[#e8eaed]">
          
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md py-2 [&>svg]:w-5 [&>svg]:h-5">
              <span className="flex-1 text-sm">{language}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="bg-white dark:bg-[#202124] border-gray-200 dark:border-[#3c4043] shadow-md rounded-lg p-1 text-[#202124] dark:text-[#e8eaed]">
              <DropdownMenuItem 
                onClick={() => handleLanguageChange("不限语言")}
                className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md flex items-center gap-2 py-2"
              >
                {language === "不限语言" ? <Check className="w-5 h-5" /> : <div className="w-5 h-5" />}
                <span className="text-sm">不限语言</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleLanguageChange("搜索简体中文网页")}
                className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md flex items-center gap-2 py-2"
              >
                {language === "搜索简体中文网页" ? <Check className="w-5 h-5" /> : <div className="w-5 h-5" />}
                <span className="text-sm">搜索简体中文网页</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator className="bg-gray-200 dark:bg-[#3c4043]" />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md py-2 [&>svg]:w-5 [&>svg]:h-5">
              <span className="flex-1 text-sm">{time}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="bg-white dark:bg-[#202124] border-gray-200 dark:border-[#3c4043] shadow-md rounded-lg p-1 text-[#202124] dark:text-[#e8eaed]">
              {[
                "时间不限",
                "过去 1 小时内",
                "过去 24 小时内",
                "过去 1 周内",
                "过去 1 个月内",
                "过去 1 年内",
              ].map((t) => (
                <DropdownMenuItem 
                  key={t}
                  onClick={() => handleTimeChange(t)}
                  className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md flex items-center gap-2 py-2"
                >
                  {time === t ? <Check className="w-5 h-5" /> : <div className="w-5 h-5" />}
                  <span className="text-sm">{t}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="bg-gray-200 dark:bg-[#3c4043]" />
              <DropdownMenuItem 
                className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md flex items-center gap-2 py-2"
              >
                <div className="w-5 h-5" />
                <span className="text-sm">自定义日期范围...</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator className="bg-gray-200 dark:bg-[#3c4043]" />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md py-2 [&>svg]:w-5 [&>svg]:h-5">
              <span className="flex-1 text-sm">{resultType}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="bg-white dark:bg-[#202124] border-gray-200 dark:border-[#3c4043] shadow-md rounded-lg p-1 text-[#202124] dark:text-[#e8eaed]">
              {["所有结果", "逐字匹配"].map((r) => (
                <DropdownMenuItem 
                  key={r}
                  onClick={() => handleResultTypeChange(r)}
                  className="hover:bg-gray-100 dark:hover:bg-[#303134] focus:bg-gray-100 dark:focus:bg-[#303134] cursor-pointer rounded-md flex items-center gap-2 py-2"
                >
                  {resultType === r ? <Check className="w-5 h-5" /> : <div className="w-5 h-5" />}
                  <span className="text-sm">{r}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
