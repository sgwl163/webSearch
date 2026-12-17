import type { SearchExtension } from '@/api/webSearch';

interface ExtensionsProps {
  items?: SearchExtension[];
  position: number | 'sidebar';
}

// 仅渲染 HotGo 搜索接口经过白名单清洗、完成占位符替换的内容。不要在这里拼接查询参数。
export function Extensions({ items, position }: ExtensionsProps) {
  if (!Array.isArray(items)) return null;
  return items.map(item => {
    if (!item || (position !== 'sidebar' && item.position !== position)) return null;
    const html = position === 'sidebar' ? item.sidebarContent : item.content;
    if (typeof html !== 'string' || !html.trim()) return null;
    return (
      <section
        key={item.id}
        aria-label={item.name}
        className="mb-6 overflow-x-auto rounded-2xl border border-[#dadce0] p-4 text-sm leading-relaxed [overflow-wrap:anywhere] dark:border-[#3c4043] [&_a]:text-[#1a0dab] dark:[&_a]:text-[#8ab4f8] [&_a:hover]:underline [&_iframe]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_p+p]:mt-2 [&_th]:p-2 [&_td]:p-2 [&_h2]:text-lg [&_h3]:text-base [&_h2]:font-medium [&_h3]:font-medium"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}
