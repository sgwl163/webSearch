import { hasJsonContentType, isSameOriginRequest, readBoundedJson } from '@/api/webSearch/ads';

export function respond(data: unknown, status = 200) {
  return Response.json({ code: status === 200 ? 0 : status, message: '', data }, {
    status, headers: { 'Cache-Control': 'no-store' },
  });
}

export async function parsePost(request: Request) {
  if (!isSameOriginRequest(request)) return respond(null, 403);
  if (!hasJsonContentType(request)) return respond(null, 415);
  return readBoundedJson(request);
}
