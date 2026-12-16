export function getSearchSuggestions(history: string[], input: string, limit = 8) {
  const query = input.trim().toLocaleLowerCase();
  if (!query) return history.slice(0, limit);

  const seen = new Set<string>();
  return history
    .map((term, index) => ({ term: term.trim(), index }))
    .filter(({ term }) => term && term.toLocaleLowerCase().includes(query))
    .sort((a, b) => {
      const aPrefix = a.term.toLocaleLowerCase().startsWith(query) ? 0 : 1;
      const bPrefix = b.term.toLocaleLowerCase().startsWith(query) ? 0 : 1;
      return aPrefix - bPrefix || a.index - b.index;
    })
    .filter(({ term }) => {
      const key = term.toLocaleLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit)
    .map(({ term }) => term);
}

export function mergeSuggestions(history: string[], indexed: string[], input: string) {
  const local = getSearchSuggestions(history, input);
  const seen = new Set(local.map(term => term.toLocaleLowerCase()));
  const matches = getSearchSuggestions(indexed, input).filter(term => !seen.has(term.toLocaleLowerCase()));
  const recent = local.slice(0, Math.max(4, 8 - matches.length));
  return [...recent, ...matches].slice(0, 8);
}

export function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function splitHighlightedText(text: string, terms: string[]) {
  const normalized = [...new Set(terms.map(term => term.trim()).filter(Boolean))]
    .sort((a, b) => b.length - a.length);
  if (!text || normalized.length === 0) return [{ text, highlighted: false }];

  const matcher = new RegExp(`(${normalized.map(escapeRegExp).join('|')})`, 'giu');
  const parts: { text: string; highlighted: boolean }[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(matcher)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push({ text: text.slice(lastIndex, index), highlighted: false });
    parts.push({ text: match[0], highlighted: true });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) parts.push({ text: text.slice(lastIndex), highlighted: false });
  return parts.length ? parts : [{ text, highlighted: false }];
}
