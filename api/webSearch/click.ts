export const searchClickPath = '/api/webSearch/click';

export interface SearchClick {
  searchId: string;
  documentId: string;
  source: 'organic' | 'recommendation';
  position: number;
}

export function isSearchClick(value: unknown): value is SearchClick {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 4) return false;
  const { searchId, documentId, source, position } = value as Partial<SearchClick>;
  return typeof searchId === 'string' && /^[0-9a-f]{32}$/.test(searchId)
    && typeof documentId === 'string' && /^[1-9][0-9]*$/.test(documentId)
    && (source === 'organic' || source === 'recommendation')
    && typeof position === 'number' && Number.isSafeInteger(position) && position > 0;
}
