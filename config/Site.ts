interface site {
    siteName: string;
    siteTitle: string;
    siteKeywords: string;
    siteDescription: string;
    siteCopyRight: string;
    siteIcp: string;
    cdnUrl: string;
    logo: string;
    email?: string;
    phone?: string;
}

export const site: site = {
    siteName: "快搜一下",
    siteTitle: "快搜一下 - 快速搜索引擎",
    siteKeywords: "快搜一下, 搜索引擎, 快速搜索, 在线搜索",
    siteDescription: "快搜一下是一个快速搜索引擎，提供高效的在线搜索服务，帮助用户快速找到所需信息。",
    siteCopyRight: "copyright © 2025 快搜一下 all rights reserved.",
    siteIcp: "京ICP备2025112105号-7",
    cdnUrl: "https://thinkct.oss-cn-beijing.aliyuncs.com",
    logo: "/images/logo.png",
    email: "api@phups.com",
    phone: "185-1000-3363",
}
