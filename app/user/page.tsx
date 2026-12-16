import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentSession, signOut } from '@/auth';
import { site } from '@/config/Site';
import { getLocale } from '@/app/i18n';
import AccountPanel from './panel';

export async function generateMetadata(): Promise<Metadata> {
  const { messages: { account } } = await getLocale();
  return { title: account.title, robots: { index: false, follow: false } };
}

async function logout() {
  'use server';
  await signOut({ redirectTo: '/' });
}

export default async function UserCenter() {
  const [session, { lng, messages: { account } }] = await Promise.all([currentSession(), getLocale()]);
  if (!session?.user?.id || session.authError) redirect('/login');
  const user = session.user;
  const displayName = user.nickname || user.username || user.email || account.title;
  return (
    <main className="min-h-dvh bg-white text-[#202124] dark:bg-[#202124] dark:text-[#e8eaed]">
      <header className="flex h-16 items-center justify-between border-b border-[#dadce0] px-5 dark:border-[#3c4043] sm:px-10">
        <Link href="/" className="text-base font-medium text-[#202124] hover:underline dark:text-[#e8eaed]">{site.siteName}</Link>
        <div className="flex items-center gap-5">
          <span className="hidden max-w-60 truncate text-sm text-[#5f6368] dark:text-[#bdc1c6] sm:inline">{displayName}</span>
          <form action={logout}>
            <button type="submit" className="text-sm text-[#5f6368] hover:text-[#202124] hover:underline dark:text-[#bdc1c6] dark:hover:text-white">{account.logout}</button>
          </form>
        </div>
      </header>
      <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="text-2xl font-normal">{account.title}</h1>
        <section aria-labelledby="profile-title" className="mt-8">
          <h2 id="profile-title" className="text-lg font-medium">{account.profile}</h2>
          <dl className="mt-4 divide-y divide-[#dadce0] border-y border-[#dadce0] dark:divide-[#3c4043] dark:border-[#3c4043]">
            {[[account.username, user.username], [account.nickname, user.nickname], [account.email, user.email]].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(6rem,30%)_1fr] gap-4 py-4 text-sm">
                <dt className="text-[#5f6368] dark:text-[#bdc1c6]">{label}</dt><dd className="break-all">{value || '—'}</dd>
              </div>
            ))}
          </dl>
        </section>
        <AccountPanel lng={lng} />
        <Link href="/" className="mt-8 inline-block text-sm text-[#5f6368] hover:text-[#202124] hover:underline dark:text-[#bdc1c6] dark:hover:text-white">{account.back}</Link>
      </section>
    </main>
  );
}
