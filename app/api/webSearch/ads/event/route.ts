import { reportAdsEvent, validateAdsEvent } from '@/api/webSearch/ads';
import { parsePost, respond } from '../proxy';

export async function POST(request: Request) {
  const input = await parsePost(request);
  if (input instanceof Response) return input;
  if (!validateAdsEvent(input)) return respond(null, 400);
  const { code } = await reportAdsEvent(input);
  return code === 0 ? respond({}) : respond(null, 502);
}
