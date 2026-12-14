"use client";

import { Search, Sparkles, ChevronRight } from "lucide-react";

// 搜索结果数据模拟
const mockResults = [
  {
    id: "1",
    siteName: "SpeedTest.cn",
    displayUrl: "https://www.speedtest.cn",
    title: "测速网- 专业测速, 网速测试, 宽带提速, 游戏测速, 直播测速 ...",
    url: "#",
    description: "测速网 (SpeedTest.cn) 提供<strong>网速测试</strong>，网络质量测试，宽带测速，Wi-Fi测速，5G测速，IPv6测速，带<br/>宽检测，路由器测速，网关测速，宽带提速，宽带升级，网络加速，内网测速，专网测速，...",
    icon: "S",
    iconBg: "bg-gray-200 dark:bg-gray-700",
    iconText: "text-gray-500 dark:text-gray-400"
  },
  {
    id: "2",
    siteName: "Speedtest by Ookla",
    displayUrl: "https://www.speedtest.net > zh-Hans",
    title: "Speedtest",
    url: "#",
    description: "应用程序版本的Speedtest 更完美下载Speedtest 应用程序，获取更多指标、视频<strong>测试</strong>、移动网络覆盖地图<br/>等内容. Get it on Google Play.",
    icon: "S",
    iconBg: "bg-black",
    iconText: "text-white"
  },
  {
    id: "3",
    siteName: "Google for Developers",
    displayUrl: "https://developers.google.com > docs > structured-data",
    title: "架构标记测试工具 | 搜索中心 | Search Central",
    url: "#",
    description: "这是一款<strong>测试</strong>结构化数据的官方Google 工具，可用于查看系统能根据您网页上的结构化数据生成哪些<br/>Google 富媒体搜索结果。您还可以预览富媒体搜索结果在搜索结果中的 ...",
    icon: "G",
    iconBg: "bg-white border border-gray-200",
    iconText: "font-bold text-[#4285f4]"
  },
  {
    id: "4",
    siteName: "维基百科，自由的百科全书",
    displayUrl: "https://zh.wikipedia.org > wiki > 软件测试",
    title: "软件测试 - 维基百科",
    url: "#",
    description: "软件<strong>测试</strong>（英语：Software Testing），描述一种用来促进鉴定软件的正确性、完整性、安全性和质量的过程。换句话说，软件<strong>测试</strong>是一种实际输出与预期输出之间的审核或者比较...",
    icon: "W",
    iconBg: "bg-gray-100",
    iconText: "font-bold text-black dark:text-black"
  },
  {
    id: "5",
    siteName: "阿里云",
    displayUrl: "https://www.aliyun.com > product > pts",
    title: "性能测试 PTS - 阿里云",
    url: "#",
    description: "性能<strong>测试</strong> PTS（Performance Testing Service）是卓越的SaaS性能<strong>测试</strong>平台，具备强大的分布式压测能力，可模拟海量用户的真实业务场景，全方位验证系统可用性和稳定性...",
    icon: "A",
    iconBg: "bg-[#ff6a00]",
    iconText: "text-white"
  },
  {
    id: "6",
    siteName: "Postman",
    displayUrl: "https://www.postman.com > api-platform > api-testing",
    title: "API Testing Tool - Postman API Platform",
    url: "#",
    description: "Automate your API <strong>tests</strong>. Postman makes it easy to write and run API <strong>tests</strong> to ensure that your API is working as expected. You can write <strong>tests</strong> in JavaScript...",
    icon: "P",
    iconBg: "bg-[#ff6c37]",
    iconText: "text-white font-bold"
  },
  {
    id: "7",
    siteName: "知乎专栏",
    displayUrl: "https://zhuanlan.zhihu.com > ...",
    title: "什么是测试工程师？测试到底是做什么的？",
    url: "#",
    description: "软件<strong>测试</strong>工程师（Software Testing Engineer）指理解产品的功能要求，并对其进行<strong>测试</strong>，检查软件有没有缺陷（Bug），测试软件是否具有稳定性（Robustness）、安全性...",
    icon: "知",
    iconBg: "bg-[#0066ff]",
    iconText: "text-white text-xs font-bold"
  },
  {
    id: "8",
    siteName: "Selenium",
    displayUrl: "https://www.selenium.dev",
    title: "Selenium",
    url: "#",
    description: "Selenium is an umbrella project for a range of tools and libraries that enable and support the automation of web browsers. It provides extensions to emulate user interaction...",
    icon: "Se",
    iconBg: "bg-[#43B02A]",
    iconText: "text-white font-bold text-[10px]"
  }
];

// 用户还搜索了数据模拟
const mockRelatedSearches = [
  "无线网速测试", "测网速网",
  "检测当前网速", "百度网速测试",
  "在网测速", "网速测试 宽带测试",
  "测试网速稳定性", "网络测试"
];


export const SearchContent = ({ query }: { query: string }) => {
  if (!query) {
    return (
      <div className="flex-1 w-full px-4 sm:pl-[172px] sm:pr-8 py-6 max-w-[800px]">
        <p className="text-gray-500">请输入搜索内容...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full px-4 sm:pl-[172px] sm:pr-8 py-4 sm:py-6 max-w-[850px]">
      <div className="text-[#70757a] dark:text-[#9aa0a6] text-sm mb-4 sm:mb-6">
        找到约 12,300,000 条结果 （用时 0.35 秒）
      </div>

      {/* AI 概览区域 */}
      <div className="mb-8 border border-gray-200 dark:border-[#3c4043] rounded-xl p-5 bg-[#f8f9fa] dark:bg-[#303134]">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-[#4285f4]" />
          <span className="text-lg text-[#202124] dark:text-[#e8eaed]">AI 概览</span>
        </div>
        <div className="text-[#4d5156] dark:text-[#bdc1c6] text-sm leading-relaxed mb-4">
          <strong>测试</strong>（Test）是测量和试验的综合，旨在评估、验证软件或系统的功能、性能及可靠性。它通过专门的工具、设备或软件代码（如MeterSphere）获取数据、查找缺陷，以确保系统符合用户需求。
        </div>
        <div className="text-[#202124] dark:text-[#e8eaed] text-sm font-medium mb-2">
          常见测试类型包括：
        </div>
        <ul className="list-disc pl-5 text-[#4d5156] dark:text-[#bdc1c6] text-sm space-y-2 mb-4">
          <li><strong>软件测试：</strong>验证软件是否按预期运行，包含手动和自动测试。</li>
          <li><strong>网速测试：</strong>如使用 FAST.com 或 Speedtest 测量下载和上传速度。</li>
          <li><strong>结构化数据测试：</strong>利用搜索中心工具 检查网页数据。</li>
        </ul>
      </div>

      {/* JSON 数据渲染列表 */}
      {mockResults.map((result) => (
        <div key={result.id} className="mb-8">
          <div className="flex items-center text-sm mb-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center mr-3 shrink-0 ${result.iconBg}`}>
              <span className={result.iconText}>{result.icon}</span>
            </div>
            <div>
              <div className="text-[#202124] dark:text-[#dadce0] truncate max-w-[300px] sm:max-w-full">{result.siteName}</div>
              <div className="text-[#4d5156] dark:text-[#bdc1c6] text-xs truncate max-w-[300px] sm:max-w-full">{result.displayUrl}</div>
            </div>
          </div>
          <a href={result.url} className="text-[#1a0dab] dark:text-[#8ab4f8] text-xl hover:underline mb-1 inline-block">
            {result.title}
          </a>
          <div 
            className="text-[#4d5156] dark:text-[#bdc1c6] text-sm leading-snug"
            dangerouslySetInnerHTML={{ __html: result.description }}
          />
        </div>
      ))}

      {/* 用户还搜索了 (Deep dive into) */}
      <div className="mt-8 sm:mt-10 mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl text-[#202124] dark:text-[#e8eaed] mb-3 sm:mb-4">Deep dive into {query}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-[700px]">
          {mockRelatedSearches.map((item, index) => (
            <div key={index} className="flex items-center px-4 py-3 bg-[#f1f3f4] dark:bg-[#303134] hover:bg-[#e8eaed] dark:hover:bg-[#3c4043] rounded-full cursor-pointer transition-colors">
              <Search className="w-4 h-4 text-[#70757a] dark:text-[#9aa0a6] mr-3 shrink-0" />
              <span className="text-[#202124] dark:text-[#e8eaed] text-sm font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 提示信息 */}
      <div className="my-8 text-xs text-[#70757a] dark:text-[#9aa0a6] space-y-4 max-w-[700px]">
        <p>Some results are removed in response to a notice of local law requirement. For more information, please see <a href="#" className="text-[#1a0dab] dark:text-[#8ab4f8] hover:underline">here</a>.</p>
        <div className="border-t border-[#ebebeb] dark:border-[#3c4043] pt-4">
          <p className="mb-2">Some results have been hidden because they may be inaccessible to you.</p>
          <a href="#" className="text-[#1a0dab] dark:text-[#8ab4f8] hover:underline">Show inaccessible results</a>
        </div>
      </div>

      {/* 分页组件 */}
      <div className="flex items-center justify-center sm:justify-start mb-12 sm:mb-16 mt-6 sm:mt-8">
        <div className="flex items-center space-x-2">
          {/* 当前页 */}
          <div className="flex flex-col items-center justify-center cursor-pointer w-10 h-10 relative">
            <span className="text-[#202124] dark:text-[#e8eaed] text-base font-medium">1</span>
            <div className="absolute bottom-0 w-7 h-[3px] bg-[#202124] dark:bg-[#8ab4f8] rounded-sm"></div>
          </div>
          {/* 其他页 (悬浮时显示方块背景) */}
          <div className="flex flex-col items-center justify-center cursor-pointer w-10 h-10 hover:bg-[#f1f3f4] dark:hover:bg-[#303134] rounded transition-colors">
            <span className="text-[#1a0dab] dark:text-[#8ab4f8] text-base">2</span>
          </div>
          <div className="flex flex-col items-center justify-center cursor-pointer w-10 h-10 hover:bg-[#f1f3f4] dark:hover:bg-[#303134] rounded transition-colors">
            <span className="text-[#1a0dab] dark:text-[#8ab4f8] text-base">3</span>
          </div>
          {/* 下一页箭头 */}
          <div className="flex flex-col items-center justify-center cursor-pointer w-10 h-10 hover:bg-[#f1f3f4] dark:hover:bg-[#303134] rounded-full transition-colors ml-2">
            <ChevronRight className="w-5 h-5 text-[#70757a] dark:text-[#9aa0a6]" strokeWidth={1.5} />
          </div>
        </div>
      </div>

    </div>
  );
};
