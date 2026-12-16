import { getAdsInfo, isAdsInfo } from '@/api/webSearch/ads';
import { respond } from '../proxy';

export async function GET() {
  const { code, data } = await getAdsInfo();
  if (code !== 0 || !isAdsInfo(data)) return respond(null, 503);
  return respond({ applyOpen: data.applyOpen, contact: data.contact });
}
