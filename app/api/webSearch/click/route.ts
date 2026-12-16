import { isSearchClick, searchClickPath } from '@/api/webSearch/click';
import { Http } from '@/utils/request';

export async function POST(request: Request) {
  const site = request.headers.get('sec-fetch-site');
  const origin = request.headers.get('origin');
  // A no-referrer POST can have a null Origin. Prefer the browser's fetch metadata.
  if (site ? site !== 'same-origin' : origin !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return new Response(null, { status: 415 });
  }

  const click: unknown = await request.json().catch(() => null);
  if (!isSearchClick(click)) return new Response(null, { status: 400 });

  const { code } = await Http.request<unknown>(
    {
      method: 'POST',
      url: searchClickPath,
      params: click,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
    },
    { auth: false, showErrorMessage: false, showCodeMessage: false },
  );
  return new Response(null, { status: code === 0 ? 204 : 502 });
}
