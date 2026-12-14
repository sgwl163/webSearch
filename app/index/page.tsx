import type { Metadata } from "next";
import ClientPage from "@/components/index";
import { site } from "@/config/Site";

// 根布局已配置 title.template = "%s - 快搜一下"，此处只提供相对标题
export const metadata: Metadata = {
  title: "快速搜索引擎",
  description: site.siteDescription,
  keywords: site.siteKeywords,
};

export default function IndexPage() {
  return <ClientPage />;
}
