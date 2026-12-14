"use client";

import { Share2, Globe, MessageCircle, PlaySquare, Code2, ChevronDown } from "lucide-react";

export const KnowledgePanel = ({ query }: { query: string }) => {
  if (!query) return null;
  
  return (
    <div className="hidden xl:block w-[360px] ml-4 mt-4 mr-8 border border-[#dadce0] dark:border-[#3c4043] rounded-2xl overflow-hidden self-start">
      {/* 图片部分 */}
      <div className="flex h-[120px] bg-gray-100 dark:bg-[#303134] gap-1 p-1">
        <div className="flex-[2] bg-gray-200 dark:bg-gray-600 rounded-tl-xl overflow-hidden flex items-center justify-center">
          <span className="text-gray-400 text-sm">图片</span>
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex-1 bg-gray-200 dark:bg-gray-600 overflow-hidden flex items-center justify-center">
            <span className="text-gray-400 text-xs">图</span>
          </div>
          <div className="flex-1 bg-gray-200 dark:bg-gray-600 overflow-hidden flex items-center justify-center">
            <span className="text-gray-400 text-xs">图</span>
          </div>
        </div>
        <div className="flex-[1.5] bg-gray-200 dark:bg-gray-600 rounded-tr-xl overflow-hidden flex items-center justify-center">
          <span className="text-gray-400 text-sm">更多图片</span>
        </div>
      </div>
      
      {/* 标题部分 */}
      <div className="p-4 border-b border-[#dadce0] dark:border-[#3c4043]">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-[28px] font-normal text-[#202124] dark:text-[#e8eaed] capitalize">{query}</h2>
          <Share2 className="w-5 h-5 text-[#70757a] cursor-pointer" />
        </div>
        <p className="text-sm text-[#70757a] dark:text-[#9aa0a6]">主题介绍</p>
      </div>

      {/* 详细描述 */}
      <div className="p-4 border-b border-[#dadce0] dark:border-[#3c4043]">
        <p className="text-sm text-[#4d5156] dark:text-[#bdc1c6] leading-relaxed mb-3">
          <strong>{query}</strong> 是一个非常受关注的主题。这段文字是模拟的知识面板摘要，旨在为用户提供快速的背景信息。它通常包含该主题的定义、历史和核心概念。
        </p>
        <div className="text-xs text-[#70757a] dark:text-[#9aa0a6]">
          维基百科
        </div>
      </div>

      {/* 社交媒体/官方链接 */}
      <div className="p-4 flex gap-4 border-b border-[#dadce0] dark:border-[#3c4043]">
        <div className="flex flex-col items-center gap-1 cursor-pointer group">
          <div className="w-10 h-10 rounded-full border border-[#dadce0] dark:border-[#5f6368] flex items-center justify-center group-hover:bg-[#f8f9fa] dark:group-hover:bg-[#303134]">
            <Globe className="w-5 h-5 text-[#1a0dab] dark:text-[#8ab4f8]" />
          </div>
          <span className="text-xs text-[#70757a] dark:text-[#9aa0a6] group-hover:underline">官网</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-10 h-10 rounded-full border border-[#dadce0] dark:border-[#5f6368] flex items-center justify-center group-hover:bg-[#f8f9fa] dark:group-hover:bg-[#303134]">
              <MessageCircle className="w-5 h-5 text-[#1da1f2]" />
            </div>
            <span className="text-xs text-[#70757a] dark:text-[#9aa0a6] group-hover:underline">Twitter</span>
          </div>
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-10 h-10 rounded-full border border-[#dadce0] dark:border-[#5f6368] flex items-center justify-center group-hover:bg-[#f8f9fa] dark:group-hover:bg-[#303134]">
              <PlaySquare className="w-5 h-5 text-[#ff0000]" />
            </div>
            <span className="text-xs text-[#70757a] dark:text-[#9aa0a6] group-hover:underline">YouTube</span>
          </div>
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-10 h-10 rounded-full border border-[#dadce0] dark:border-[#5f6368] flex items-center justify-center group-hover:bg-[#f8f9fa] dark:group-hover:bg-[#303134]">
              <Code2 className="w-5 h-5 text-[#333] dark:text-[#e8eaed]" />
            </div>
            <span className="text-xs text-[#70757a] dark:text-[#9aa0a6] group-hover:underline">GitHub</span>
          </div>
      </div>

      {/* 属性信息 */}
      <div className="p-4 text-sm text-[#4d5156] dark:text-[#bdc1c6]">
        <div className="mb-2 flex">
          <span className="font-bold text-[#202124] dark:text-[#e8eaed] w-20 shrink-0">相关领域：</span> 
          <span>计算机科学、信息技术</span>
        </div>
        <div className="mb-2 flex">
          <span className="font-bold text-[#202124] dark:text-[#e8eaed] w-20 shrink-0">核心工具：</span> 
          <span className="text-[#1a0dab] dark:text-[#8ab4f8] cursor-pointer hover:underline">工具A</span>, 
          <span className="text-[#1a0dab] dark:text-[#8ab4f8] cursor-pointer hover:underline ml-1">工具B</span>
        </div>
        <div className="flex">
          <span className="font-bold text-[#202124] dark:text-[#e8eaed] w-20 shrink-0">相关搜索：</span> 
          <span>如何学习 {query}, {query} 教程</span>
        </div>
      </div>

      {/* 相关人物/组织 */}
      <div className="p-4 border-t border-[#dadce0] dark:border-[#3c4043]">
        <h3 className="text-lg text-[#202124] dark:text-[#e8eaed] mb-3">相关人物 / 组织</h3>
        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-2 cursor-pointer w-16">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
              <span className="text-gray-400 text-xs">头像</span>
            </div>
            <span className="text-xs text-[#202124] dark:text-[#e8eaed] text-center line-clamp-2 hover:underline text-[#1a0dab] dark:hover:text-[#8ab4f8]">创始人</span>
          </div>
          <div className="flex flex-col items-center gap-2 cursor-pointer w-16">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
              <span className="text-gray-400 text-xs">Logo</span>
            </div>
            <span className="text-xs text-[#202124] dark:text-[#e8eaed] text-center line-clamp-2 hover:underline text-[#1a0dab] dark:hover:text-[#8ab4f8]">所属机构</span>
          </div>
          <div className="flex flex-col items-center gap-2 cursor-pointer w-16">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
              <span className="text-gray-400 text-xs">头像</span>
            </div>
            <span className="text-xs text-[#202124] dark:text-[#e8eaed] text-center line-clamp-2 hover:underline text-[#1a0dab] dark:hover:text-[#8ab4f8]">核心贡献者</span>
          </div>
        </div>
      </div>

      {/* 用户还问了 (People also ask) 样式区 */}
      <div className="border-t border-[#dadce0] dark:border-[#3c4043]">
        <div className="p-4 py-3 flex items-center justify-between cursor-pointer hover:bg-[#f8f9fa] dark:hover:bg-[#303134] transition-colors">
          <span className="text-[#202124] dark:text-[#e8eaed] text-sm">{query} 是什么？</span>
          <ChevronDown className="w-5 h-5 text-[#70757a] dark:text-[#9aa0a6]" />
        </div>
        <div className="border-t border-[#dadce0] dark:border-[#3c4043] p-4 py-3 flex items-center justify-between cursor-pointer hover:bg-[#f8f9fa] dark:hover:bg-[#303134] transition-colors">
          <span className="text-[#202124] dark:text-[#e8eaed] text-sm">如何使用 {query}？</span>
          <ChevronDown className="w-5 h-5 text-[#70757a] dark:text-[#9aa0a6]" />
        </div>
      </div>
    </div>
  );
};
