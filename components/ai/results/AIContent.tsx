"use client";

import { Sparkles } from "lucide-react";

export const AIContent = ({ query }: { query: string }) => {
  return (
    <div className="flex-1 w-full max-w-[850px] px-4 sm:pl-[172px] sm:pr-8 py-6 pb-24">
      {/* 搜索统计 */}
      <div className="text-sm text-[#70757a] dark:text-[#9aa0a6] mb-6">
        AI 模式已开启，为您生成深度解答 ({query})
      </div>

      {/* AI 回答区域 */}
      <div className="bg-white dark:bg-[#303134] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_4px_12px_rgba(0,0,0,0.1)] sm:shadow-[0_2px_5px_1px_rgba(64,60,67,0.16)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5)] sm:dark:shadow-[0_2px_5px_1px_rgba(0,0,0,0.5)] border border-transparent dark:border-[#5f6368] sm:dark:border-transparent relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4285f4] via-[#ea4335] via-[#fbbc05] to-[#34a853]"></div>
        
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="w-6 h-6 text-[#1a73e8] dark:text-[#8ab4f8]" />
          <h2 className="text-xl sm:text-2xl font-medium text-[#202124] dark:text-[#e8eaed]">AI 深度解答</h2>
        </div>
        
        <div className="space-y-4 text-base text-[#4d5156] dark:text-[#bdc1c6] leading-relaxed">
          <p>
            这是关于 <strong>{query}</strong> 的 AI 深度分析。AI 模式下，我们会为您整合多方信息，提供更全面、结构化的解答。
          </p>
          <p>
            由于这是一个演示页面，我们没有接入真实的 AI 后端，因此这里显示的是占位内容。在实际应用中，这里会流式输出大语言模型生成的长文本回答，可能包括：
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>概念解释和定义</li>
            <li>步骤指导和教程</li>
            <li>多角度对比和分析</li>
            <li>相关代码示例或表格数据</li>
          </ul>
        </div>
        
        <div className="mt-8 pt-4 border-t border-gray-200 dark:border-[#3c4043] flex items-center justify-between">
          <div className="text-xs text-[#70757a] dark:text-[#9aa0a6]">
            由 AI 生成，内容仅供参考
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-1.5 text-sm font-medium text-[#1a73e8] dark:text-[#8ab4f8] hover:bg-blue-50 dark:hover:bg-[rgba(138,180,248,0.08)] rounded-full transition-colors">
              复制
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-[#1a73e8] dark:text-[#8ab4f8] hover:bg-blue-50 dark:hover:bg-[rgba(138,180,248,0.08)] rounded-full transition-colors">
              重新生成
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};