import { signOut } from "next-auth/react";

import { isProtectedAuthPath } from "@/utils/auth/routes";

let invalidatingSession: Promise<void> | null = null;

export function invalidateClientSession(): Promise<void> {
    if (typeof window === "undefined") return Promise.resolve();
    if (invalidatingSession) return invalidatingSession;

    // Header 和并发接口可能同时发现令牌失效，只清理一次会话。
    invalidatingSession = (async () => {
        try {
            await signOut({ redirect: false });
        } catch (error) {
            console.error("[auth] 清理失效会话失败", error);
        } finally {
            // 使用清理完成时的路由，避免用户已返回公开页却被旧请求带走。
            const { pathname, search, hash } = window.location;
            if (isProtectedAuthPath(pathname)) {
                const params = new URLSearchParams({ callbackUrl: `${pathname}${search}${hash}` });
                window.location.assign(`/login?${params}`);
            }
        }
    })().finally(() => {
        invalidatingSession = null;
    });

    return invalidatingSession;
}