import { site } from '@/config/Site';

const letters = [
  { text: '快', color: 'text-[#4285f4]' },
  { text: '搜', color: 'text-[#ea4335]' },
  { text: '一', color: 'text-[#fbbc05]' },
  { text: '下', color: 'text-[#4285f4]' },
];

export function BrandLogo({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const sizes = size === 'lg'
    ? ['text-5xl sm:text-7xl', 'text-4xl sm:text-[3.25rem]']
    : ['text-[1.75rem]', 'text-2xl'];

  return (
    <span role="img" aria-label={site.siteName} className="inline-flex items-end font-medium tracking-tighter select-none">
      {letters.map(({ text, color }, index) => (
        <span key={text} aria-hidden="true" className={`${color} ${sizes[index === 0 ? 0 : 1]} leading-[0.8]`}>
          {text}
        </span>
      ))}
    </span>
  );
}
