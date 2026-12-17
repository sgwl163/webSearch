export type SearchMode = 'web' | 'images';

export function getSearchMode(type: string | null | undefined): SearchMode {
  return type?.trim() === 'images' ? 'images' : 'web';
}

export function searchHref(
  { query, site, period, page = 1 }: { query: string; site?: string; period?: string; page?: number },
  mode: SearchMode = 'web',
  path: '/search' | '/ai' = '/search',
) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (path === '/search' && mode === 'images') params.set('type', 'images');
  if (site) params.set('site', site);
  if (period) params.set('period', period);
  if (page > 1) params.set('page', String(page));
  return params.size ? `${path}?${params}` : path;
}
