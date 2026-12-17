'use server';

import { searchWeb } from '@/api/webSearch';

export async function findLuckyResult(rawQuery: string): Promise<string | null> {
  const query = rawQuery.trim();
  if (!query || Array.from(query).length > 200) return null;

  try {
    const { code, data } = await searchWeb({ query, page: 1, pageSize: 10 });
    if (code !== 0 || !Array.isArray(data?.results)) return null;

    for (const result of data.results) {
      try {
        const url = new URL(result.url);
        if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) {
          return url.href;
        }
      } catch {
        // Skip malformed result links and continue to the next result.
      }
    }
  } catch {
    // Let the caller fall back to the regular results page.
  }

  return null;
}
