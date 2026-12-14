import { getSession } from 'next-auth/react';
import { invalidateClientSession } from '@/utils/auth/session';

export interface ApiResponse<T = any> {
    code: number;
    message: string;
    data: T;
}

export interface RequestConfig {
    auth?: boolean;
    showErrorMessage?: boolean;
    showCodeMessage?: boolean;
}

export interface RequestOptions extends RequestInit {
    url: string;
    params?: object;
    timeout?: number;
    serverToken?: string;
}

const USER_TOKEN_KEY = 'userToken';
const isServer = typeof window === 'undefined';

function buildUrl(url: string, params?: object) {
    const baseUrl = isServer
        ? process.env.API_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
        : '';
    const fullUrl = /^https?:\/\//i.test(url) ? url : `${baseUrl}${url}`;
    if (!params) return fullUrl;

    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value == null) continue;
        if (Array.isArray(value)) {
            value.forEach((item, index) => query.append(`${key}[${index}]`, String(item)));
        } else {
            query.append(key, String(value));
        }
    }
    const search = query.toString();
    if (!search) return fullUrl;
    const hashIndex = fullUrl.indexOf('#');
    const [path, hash] = hashIndex === -1 ? [fullUrl, ''] : [fullUrl.slice(0, hashIndex), fullUrl.slice(hashIndex)];
    return `${path}${path.includes('?') ? '&' : '?'}${search}${hash}`;
}

function logError(message: string) {
    console.log(`[${isServer ? 'SERVER ' : ''}ERROR] ${message}`);
}

// 错误响应的 data 为 null，保留现有调用方按业务码判断的类型约定。
function failure<T>(code: number, message: string): ApiResponse<T> {
    return { code, message, data: null as T };
}

export class Http {
    static async request<T = any>(
        { url, params, timeout = 10000, serverToken, headers: inputHeaders, signal, ...init }: RequestOptions,
        { auth = true, showErrorMessage = true, showCodeMessage = true }: RequestConfig = {},
    ): Promise<ApiResponse<T>> {
        try {
            signal?.throwIfAborted();
            const method = init.method?.toUpperCase() ?? 'GET';
            const headers = new Headers(inputHeaders);
            if (!headers.has('Accept')) headers.set('Accept', 'application/json');
            if (!headers.has('server')) headers.set('server', 'true');

            let body = init.body;
            if (!(body instanceof FormData) && params && ['POST', 'PUT', 'PATCH'].includes(method)) {
                body = JSON.stringify(params);
                if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
            }

            if (auth && !headers.get(USER_TOKEN_KEY)) {
                const token = await this.getCurrentToken(serverToken);
                if (token) headers.set(USER_TOKEN_KEY, token);
            }

            const timeoutSignal = AbortSignal.timeout(timeout);
            const response = await fetch(buildUrl(url, ['GET', 'DELETE'].includes(method) ? params : undefined), {
                ...init,
                headers,
                body,
                signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
            });

            if (!response.ok) {
                const message = response.statusText || `HTTP Error: ${response.status}`;
                if (showErrorMessage) logError(`${response.status} ${message}`);
                if (!isServer && auth && response.status === 401) void invalidateClientSession();
                return failure(response.status, message);
            }

            const data: unknown = await response.json();
            if (!data || typeof data !== 'object' || !('code' in data) || typeof data.code !== 'number'
                || !('message' in data) || typeof data.message !== 'string') {
                throw new Error('接口响应格式错误');
            }

            if (!isServer && auth && [61, 401].includes(data.code)) void invalidateClientSession();
            if (showCodeMessage && data.code !== 0 && ![303, 409].includes(data.code) && data.message) {
                logError(data.message);
            }
            return { code: data.code, message: data.message, data: ('data' in data ? data.data : null) as T };
        } catch (error) {
            const message = error instanceof Error ? error.message : '网络请求发生异常';
            if (showErrorMessage && !signal?.aborted) {
                logError(error instanceof Error && error.name === 'TimeoutError' ? '请求超时，请检查网络后重试！' : message);
            }
            return failure(-1, message);
        }
    }

    private static createMethod(method: string) {
        return <T = unknown>(
            url: string,
            params?: object,
            configOrToken?: RequestConfig | string,
            serverConfig?: RequestConfig,
        ): Promise<ApiResponse<T>> => {
            if (typeof configOrToken === 'string') {
                return this.request<T>({ url, params, method, serverToken: configOrToken }, serverConfig);
            }
            return this.request<T>({ url, params, method }, configOrToken);
        };
    }

    static get = this.createMethod('GET');
    static post = this.createMethod('POST');
    static put = this.createMethod('PUT');
    static delete = this.createMethod('DELETE');

    private static async getCurrentToken(serverToken?: string): Promise<string | null> {
        if (serverToken) return serverToken;

        try {
            const session = isServer
                ? await (await import('@/auth')).currentSession()
                : await getSession();
            return session?.accessToken || null;
        } catch {
            return null;
        }
    }
}
