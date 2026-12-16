'use client';

import { Clock, Search } from 'lucide-react';

export function HistorySuggestions({
  history,
  suggestions,
  activeIndex,
  onSelect,
  onRemove,
  deleteLabel,
  emptyLabel,
}: {
  history: string[];
  suggestions: string[];
  activeIndex: number;
  onSelect: (value: string) => void;
  onRemove?: (value: string) => void;
  deleteLabel: string;
  emptyLabel: string;
}) {

  if (suggestions.length === 0) {
    return <p className="px-4 py-2 text-gray-500 text-sm text-center">{emptyLabel}</p>;
  }

  return (
    <ul role="listbox" aria-label="搜索建议" className="max-h-[360px] overflow-y-auto custom-scrollbar">
      {suggestions.map((item, index) => (
        <li key={item} role="option" aria-selected={index === activeIndex}
          className={`flex items-center px-4 py-2.5 sm:py-2 cursor-pointer text-sm sm:text-base text-black dark:text-white group ${index === activeIndex ? 'bg-gray-100 dark:bg-[#3c4043]' : 'hover:bg-gray-100 dark:hover:bg-[#3c4043]'}`}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(item)}>
          {history.includes(item)
            ? <Clock aria-label="搜索历史" className="w-4 h-4 text-gray-400 mr-3 shrink-0" />
            : <Search aria-label="索引建议" className="w-4 h-4 text-gray-400 mr-3 shrink-0" />}
          <span className="flex-1 truncate">{item}</span>
          {onRemove && history.includes(item) && <button type="button" className="text-xs text-blue-500 hover:underline ml-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(event) => { event.stopPropagation(); onRemove(item); }}>{deleteLabel}</button>}
        </li>
      ))}
    </ul>
  );
}
