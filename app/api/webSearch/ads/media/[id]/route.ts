import { adsMediaPath, isMediaId, readBoundedBytes } from '@/api/webSearch/ads';

const maxBytes = 5 * 1024 * 1024;

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const missing = () => new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (!isMediaId(id)) return missing();
  const base = process.env.API_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
  try {
    const source = await fetch(new URL(`${adsMediaPath}/${id}`, base), {
      cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(3000),
    });
    const mime = source.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (source.status !== 200 || !mime || !['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return missing();
    const bytes = await readBoundedBytes(source, maxBytes);
    if (!bytes?.length) return missing();
    return new Response(bytes, { headers: {
      'Content-Type': mime, 'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Resource-Policy': 'same-origin', 'Cache-Control': 'no-store',
    } });
  } catch {
    return missing();
  }
}
