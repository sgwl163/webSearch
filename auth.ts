import { cache } from "react";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import type { JWT } from "next-auth/jwt";

import type { ExtendedUser, LoginData } from "@/types/auth";
import { isProtectedAuthPath } from "@/utils/auth/routes";

const TOKEN_VALIDATION_INTERVAL = 5 * 60 * 1000;
const SESSION_MAX_AGE = Number(
    process.env.AUTH_SESSION_MAX_AGE ?? 37 * 24 * 60 * 60,
);

type BackendResponse<T> = { code: number; message: string; data: T | null };
type TokenInfo = { user: ExtendedUser; expireAt: number };
type AuthenticatedUser = ExtendedUser &
    Pick<LoginData, "token" | "tokenExpireAt">;

const getBackendUrl = (path: string) =>
    `${(process.env.API_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "")}${path}`;

async function requestBackend<T>(path: string, init: RequestInit) {
    const response = await fetch(getBackendUrl(path), {
        ...init,
        cache: "no-store",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...init.headers,
        },
    });
    return { response, body: (await response.json()) as BackendResponse<T> };
}

// 会话只保存展示身份所需的字段；余额、积分等资料由页面向后端现查。
const legacyTokenKeys = [
    "mobile", "gender", "birthday", "money", "score", "motto", "joinedAt",
    "lastLoginAt", "lastLoginIp", "createdAt", "updatedAt", "userInfoUpdatedAt",
] as const;

function applyUserInfo(token: JWT, user: ExtendedUser) {
    for (const key of legacyTokenKeys) delete (token as Record<string, unknown>)[key];
    token.id = String(user.id);
    token.username = user.username;
    token.nickname = user.nickname;
    token.avatar = user.avatar;
    token.email = user.email ?? null;
}

// 把后端拒绝登录的原因透传给登录表单；网络异常仍使用通用提示。
class BackendSignInError extends CredentialsSignin {
    constructor(message: string) {
        super();
        this.code = message.trim().slice(0, 100) || "credentials";
    }
}

async function getTokenInfo(accessToken: string): Promise<TokenInfo | null> {
    const { response, body } = await requestBackend<ExtendedUser>(
        "/api/user/info",
        {
            method: "GET",
            headers: { Authorization: `Bearer ${accessToken}` },
        },
    );
    const expireAt = Number(response.headers.get("x-token-expire-at"));
    return response.ok &&
        body.code === 0 &&
        body.data &&
        Number.isFinite(expireAt) &&
        expireAt > 0
        ? { user: body.data, expireAt }
        : null;
}

async function validateAccessToken(token: JWT) {
    if (!token.accessToken) {
        token.authError = "AccessTokenMissing";
        return token;
    }

    try {
        const tokenInfo = await getTokenInfo(token.accessToken);
        if (!tokenInfo) {
            token.authError = "AccessTokenInvalid";
            return token;
        }

        applyUserInfo(token, tokenInfo.user);
        token.accessTokenExpiresAt = tokenInfo.expireAt * 1000;
        token.lastValidation = Date.now();
        token.authError = undefined;
    } catch (error) {
        // 后端暂时不可用时保留现有会话；只有后端明确拒绝令牌才注销。
        console.error("[auth] 验证后端令牌失败", error);
    }

    return token;
}

// 服务端渲染读取会话时使用：同一请求内只解析和校验一次令牌。
export const currentSession = cache(() => auth());

export const { handlers, signIn, signOut, auth } = NextAuth({
    trustHost: true,
    providers: [
        Credentials({
            id: "credentials",
            name: "账号密码",
            credentials: {
                username: { label: "账号", type: "text" },
                password: { label: "密码", type: "password" },
                token: { label: "后端令牌", type: "text" },
            },
            async authorize(credentials) {
                const backendToken =
                    typeof credentials?.token === "string"
                        ? credentials.token
                        : "";
                const username =
                    typeof credentials?.username === "string"
                        ? credentials.username.trim()
                        : "";
                const password =
                    typeof credentials?.password === "string"
                        ? credentials.password
                        : "";

                if (backendToken) {
                    try {
                        const tokenInfo = await getTokenInfo(backendToken);
                        return (
                            tokenInfo && {
                                ...tokenInfo.user,
                                id: String(tokenInfo.user.id),
                                token: backendToken,
                                tokenExpireAt: tokenInfo.expireAt,
                            }
                        );
                    } catch (error) {
                        console.error("[auth] 后端认证请求失败", error);
                        return null;
                    }
                }

                if (!username || !password) return null;
                const result = await requestBackend<LoginData>("/api/user/login", {
                    method: "POST",
                    body: JSON.stringify({ username, password }),
                }).catch((error) => {
                    console.error("[auth] 后端认证请求失败", error);
                    return null;
                });
                if (!result) return null;
                const { response, body } = result;
                if (response.ok && body.code === 0 && body.data?.token) {
                    return { ...body.data, id: String(body.data.id) };
                }
                if (response.ok && body.code !== 0 && typeof body.message === "string") {
                    throw new BackendSignInError(body.message);
                }
                return null;
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user, account, trigger }) {
            if (account?.provider === "credentials" && user) {
                const userData = user as AuthenticatedUser;
                token.accessToken = userData.token;
                token.accessTokenExpiresAt = userData.tokenExpireAt * 1000;
                token.lastValidation = Date.now();
                token.authError = undefined;
                applyUserInfo(token, userData);
                return token;
            }

            // Explicit updates always revalidate on the server, including a stale error.
            if (trigger === "update") return validateAccessToken(token);

            if (
                token.authError === "AccessTokenInvalid" ||
                token.authError === "AccessTokenMissing"
            ) {
                return token;
            }

            const lastValidation = token.lastValidation ?? 0;
            // Both refresh paths use trusted backend user info, never client payload.
            if (Date.now() - lastValidation >= TOKEN_VALIDATION_INTERVAL) {
                return validateAccessToken(token);
            }

            return token;
        },
        async session({ session, token }) {
            session.user = {
                ...session.user,
                id: token.id ?? session.user.id,
                username: token.username,
                nickname: token.nickname,
                email: token.email ?? session.user.email,
                avatar: token.avatar,
            };
            session.accessToken = token.accessToken;
            session.accessTokenExpiresAt = token.accessTokenExpiresAt;
            session.authError = token.authError;
            return session;
        },
        authorized({ auth, request: { nextUrl } }) {
            return !isProtectedAuthPath(nextUrl.pathname) || (!!auth?.user?.id && !auth.authError);
        },
    },
    events: {
        async signOut(message) {
            if (!("token" in message) || !message.token?.accessToken) return;
            try {
                await requestBackend("/api/user/logout", {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${message.token.accessToken}`,
                    },
                    body: "{}",
                });
            } catch (error) {
                console.error("[auth] 后端退出登录请求失败", error);
            }
        },
    },
    session: {
        strategy: "jwt",
        maxAge: SESSION_MAX_AGE,
    },
    pages: {
        signIn: "/login",
        error: "/login",
    },
    logger: {
        error: (error) =>
            !(error instanceof CredentialsSignin) &&
            console.error("[auth][error]", error),
    },
});
