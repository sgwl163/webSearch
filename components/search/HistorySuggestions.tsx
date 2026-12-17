'use client';

import { Clock, Search } from 'lucide-react';

export function HistorySuggestions({
  id,
  label,
  history,
  suggestions,
  activeIndex,
  onSelect,
  onRemove,
  deleteLabel,
  emptyLabel,
}: {
  id: string;
  label: string;
  history: string[];
  suggestions: string[];
  activeIndex: number;
  onSelect: (value: string) => void;
  onRemove?: (value: string) => void;
  deleteLabel: string;
  emptyLabel: string;
}) {
  if (suggestions.length === 0) {
    return <p className="px-4 py-2 text-center text-sm text-gray-500">{emptyLabel}</p>;
  }

  return (
    <ul id={id} role="listbox" aria-label={label} className="max-h-[360px] overflow-y-auto custom-scrollbar">
      {suggestions.map((item, index) => {
        const isHistory = history.includes(item);
        return (
          <li key={item} role="none" className="group flex items-center px-4 text-sm text-black dark:text-white">
            <button
              type="button"
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              tabIndex={-1}
              onMouseDown={event => event.preventDefault()}
              onClick={() => onSelect(item)}
              className={`flex min-w-0 flex-1 items-center py-2.5 text-left sm:py-2 ${index === activeIndex ? 'bg-gray-100 dark:bg-[#3c4043]' : 'hover:bg-gray-100 dark:hover:bg-[#3c4043]'}`}
            >
              {isHistory
                ? <Clock aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-gray-400" />
                : <Search aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-gray-400" />}
              <span className="min-w-0 flex-1 truncate">{item}</span>
            </button>
            {onRemove && isHistory && (
              <button
                type="button"
                aria-label={`${deleteLabel} ${item}`}
                className="ml-2 shrink-0 rounded px-2 py-2 text-xs text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                onMouseDown={event => event.preventDefault()}
                onClick={() => onRemove(item)}
              >
                {deleteLabel}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
