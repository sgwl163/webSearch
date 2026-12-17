'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';

export function AccountLink({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const name = user?.nickname || user?.username || user?.email || t('account.title');
  return (
    <Link href={isAuthenticated ? '/user' : '/login'} prefetch={false}
      aria-label={t(isAuthenticated ? 'account.title' : 'account.login')}
      className={`grid h-9 shrink-0 place-items-center rounded-full bg-[#0b57d0] font-medium text-white transition-colors hover:bg-[#0842a0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:ring-offset-[#202124] ${isAuthenticated || compact ? 'w-9 text-base' : 'px-5 text-sm'}`}>
      {isAuthenticated || compact ? Array.from(isAuthenticated ? name : t('account.login'))[0] : t('account.login')}
    </Link>
  );
}
