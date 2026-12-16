import { submitAdsApplication, validateAdsApplication } from '@/api/webSearch/ads';
import { parsePost, respond } from '../proxy';

export async function POST(request: Request) {
  const input = await parsePost(request);
  if (input instanceof Response) return input;
  if (!validateAdsApplication(input)) return respond(null, 400);
  const { code, data } = await submitAdsApplication(input);
  if (code !== 0 || typeof data?.receipt !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(data.receipt)) {
    return respond(null, code === 429 ? 429 : 502);
  }
  return respond({ receipt: data.receipt });
}
