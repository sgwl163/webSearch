'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';

export function AccountLink() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const name = user?.nickname || user?.username || user?.email || t('account.title');
  return (
    <Link href={isAuthenticated ? '/user' : '/login'} prefetch={false}
      aria-label={t(isAuthenticated ? 'account.title' : 'account.login')}
      className={`grid h-9 shrink-0 place-items-center rounded-full bg-[#0b57d0] text-sm font-medium text-white hover:bg-[#0842a0] ${isAuthenticated ? 'w-9' : 'px-5'}`}>
      {isAuthenticated ? Array.from(name)[0] : t('account.login')}
    </Link>
  );
}
