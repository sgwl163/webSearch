export function normalizeSiteUrl(value?: string) {
    const url = value?.trim();
    if (!url) return undefined;

    try {
        const parsed = new URL(url);
        return ["http:", "https:"].includes(parsed.protocol)
            ? parsed.origin
            : undefined;
    } catch {
        return undefined;
    }
}

export function toAbsoluteSiteUrl(pathname: string, siteUrl: string) {
    return new URL(pathname, siteUrl).toString();
}

export function getCanonicalPathname(value: string, siteUrl: string) {
    if (!value.trim()) return undefined;

    try {
        const base = new URL(siteUrl);
        const url = new URL(value, base);
        if (!["http:", "https:"].includes(url.protocol) || url.origin !== base.origin) {
            return undefined;
        }

        // 与旧详情地址的永久跳转保持一致，避免 sitemap 收录重定向地址。
        const pathname = url.pathname.replace(/^\/([^/]+)\/detail\/([^/]+)\/?$/, "/$1/$2");
        return `${pathname}${url.search}`;
    } catch {
        return undefined;
    }
}

export function toIsoDate(value: string | number | null | undefined) {
    if (value === undefined || value === null) return undefined;

    const timestamp = typeof value === "string" && /^\d+$/.test(value)
        ? Number(value)
        : value;
    const date = new Date(
        typeof timestamp === "number" && timestamp < 100_000_000_000
            ? timestamp * 1000
            : timestamp,
    );

    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}
