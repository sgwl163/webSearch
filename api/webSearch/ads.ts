import { Http } from '@/utils/request';

export const adsInfoPath = '/api/webSearch/ads/info';
export const adsApplyPath = '/api/webSearch/ads/apply';
export const adsEventPath = '/api/webSearch/ads/event';
export const adsMediaPath = '/api/webSearch/ads/media';
export const maxAdsRequestBytes = 16 * 1024;

export type SponsoredSlot = 'top' | 'side';
export type ApplicationSlot = SponsoredSlot | 'both';
export type AdEventType = 'impression' | 'click';

export interface AdsInfo {
  applyOpen: boolean;
  contact: string;
}

export interface AdsApplication {
  brand: string;
  website: string;
  contact: string;
  slot: ApplicationSlot;
  keywords: string;
  notes: string;
  consent: true;
  requestId: string;
}

export interface AdsReceipt {
  receipt: string;
}

export interface AdsEvent {
  token: string;
  type: AdEventType;
}

export interface SponsoredAd {
  slot: SponsoredSlot;
  brand: string;
  host: string;
  official: boolean;
  icon?: string;
  image?: string;
  title: string;
  description: string;
  url: string;
  token?: string;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CONTACT_EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const CONTACT_PHONE_PATTERN = /^\+?[0-9\s().-]{6,30}$/;
const TOKEN_PATTERN = /^[A-Za-z0-9._~-]{1,512}$/;

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get('sec-fetch-site');
  const origin = request.headers.get('origin');
  try {
    if (fetchSite) return fetchSite === 'same-origin';
    return origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function hasJsonContentType(request: Request): boolean {
  return request.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase() === 'application/json';
}

export async function readBoundedBytes(request: Request | Response, limit: number) {
  const declaredLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > limit) return null;
  if (!request.body) return null;

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > limit) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

export async function readBoundedJson(request: Request): Promise<unknown> {
  const body = await readBoundedBytes(request, maxAdsRequestBytes);
  if (!body) return null;
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(body)) as unknown;
  } catch {
    return null;
  }
}

export function isValidContact(value: string): boolean {
  return CONTACT_EMAIL_PATTERN.test(value) || (CONTACT_PHONE_PATTERN.test(value) && (value.match(/[0-9]/g)?.length ?? 0) >= 6);
}

export function isValidWebsite(value: string): boolean {
  try {
    if (!/^https:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && !url.port
      && url.hostname.length <= 253 && /\.[a-z]{2,63}$/i.test(url.hostname)
      && url.hostname.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
      && !/(^|\.)(localhost|local|internal)$/i.test(url.hostname);
  } catch {
    return false;
  }
}

function hasOnlyKeys(value: Record<string, unknown>, keys: string[]): boolean {
  return Object.keys(value).length === keys.length && Object.keys(value).every(key => keys.includes(key));
}

export function validateAdsApplication(value: unknown): value is AdsApplication {
  if (!isPlainRecord(value) || !hasOnlyKeys(value, ['brand', 'website', 'contact', 'slot', 'keywords', 'notes', 'consent', 'requestId'])) return false;
  return typeof value.brand === 'string' && value.brand.trim().length > 0 && value.brand.length <= 100
    && typeof value.website === 'string' && value.website.length <= 1000 && isValidWebsite(value.website)
    && typeof value.contact === 'string' && value.contact.length <= 150 && isValidContact(value.contact)
    && (value.slot === 'top' || value.slot === 'side' || value.slot === 'both')
    && typeof value.keywords === 'string' && value.keywords.length <= 300
    && typeof value.notes === 'string' && value.notes.length <= 500
    && value.consent === true
    && typeof value.requestId === 'string' && UUID_PATTERN.test(value.requestId);
}

export function validateAdsEvent(value: unknown): value is AdsEvent {
  if (!isPlainRecord(value) || !hasOnlyKeys(value, ['token', 'type'])) return false;
  return typeof value.token === 'string' && TOKEN_PATTERN.test(value.token)
    && (value.type === 'impression' || value.type === 'click');
}

export function isAdsInfo(value: unknown): value is AdsInfo {
  return isPlainRecord(value) && typeof value.applyOpen === 'boolean'
    && typeof value.contact === 'string' && value.contact.length <= 150;
}

export function isMediaId(id: string) {
  return /^[1-9]\d{0,18}$/.test(id);
}

function isSafeSponsoredAsset(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith(adsMediaPath + '/') && isMediaId(value.slice(adsMediaPath.length + 1));
}

function safeText(value: unknown, maximum: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const normalized = value.trim();
  if (Array.from(normalized).some(c => c.charCodeAt(0) < 32 && !'\n\t\r'.includes(c))) return undefined;
  return normalized && normalized.length <= maximum ? normalized : undefined;
}

export function normalizeSponsoredAd(value: unknown): SponsoredAd | undefined {
  if (!isPlainRecord(value) || (value.slot !== 'top' && value.slot !== 'side')) return undefined;
  const brand = safeText(value.brand, 100);
  const title = safeText(value.title, 200);
  const description = safeText(value.description, 1000);
  const hostInput = safeText(value.host, 253);
  if (!brand || !title || !description || !hostInput || typeof value.official !== 'boolean') return undefined;

  let destination: URL;
  try {
    destination = new URL(typeof value.url === 'string' ? value.url : '');
  } catch {
    return undefined;
  }
  if (destination.protocol !== 'https:' || destination.username || destination.password || destination.hostname.length > 253) return undefined;

  const advertisedHost = hostInput.toLowerCase().replace(/\.$/, '');
  const actualHost = destination.hostname.toLowerCase().replace(/\.$/, '');
  if (advertisedHost !== actualHost || !isValidWebsite(destination.href) || destination.href.length > 2048) return undefined;
  const token = typeof value.token === 'string' && TOKEN_PATTERN.test(value.token) ? value.token : undefined;
  const icon = isSafeSponsoredAsset(value.icon) ? value.icon : undefined;
  const image = isSafeSponsoredAsset(value.image) ? value.image : undefined;

  return {
    slot: value.slot,
    brand,
    host: destination.hostname,
    official: value.official,
    ...(icon ? { icon } : {}),
    ...(image ? { image } : {}),
    title,
    description,
    url: destination.href,
    ...(token ? { token } : {}),
  };
}

export function normalizeSponsoredAds(value: unknown): SponsoredAd[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap(item => {
    const normalized = normalizeSponsoredAd(item);
    return normalized ? [normalized] : [];
  });
}

const anonymous = { auth: false, showErrorMessage: false, showCodeMessage: false };
const options = {
  cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
} as const;

export function getAdsInfo() {
  return Http.request<AdsInfo>({ ...options, url: adsInfoPath, timeout: 2500 }, anonymous);
}

export function submitAdsApplication(params: AdsApplication) {
  return Http.request<AdsReceipt>({ ...options, method: 'POST', url: adsApplyPath, params,
    timeout: typeof window === 'undefined' ? 5000 : 7000 }, anonymous);
}

export function reportAdsEvent(params: AdsEvent) {
  return Http.request<Record<string, never>>({ ...options, method: 'POST', url: adsEventPath,
    params, keepalive: true, timeout: 2500 }, anonymous);
}
