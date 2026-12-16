import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthError } from 'next-auth';
import { currentSession, signIn } from '@/auth';
import { site } from '@/config/Site';
import { getLocale } from '@/app/i18n';
import Submit from './Submit';

export async function generateMetadata() {
  return { title: (await getLocale()).messages.account.login, robots: { index: false } };
}

async function login(form: FormData) {
  'use server';
  try {
    await signIn('credentials', {
      username: form.get('username'), password: form.get('password'), redirectTo: '/user',
    });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    redirect('/login?error=1');
  }
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const session = await currentSession();
  if (session?.user?.id && !session.authError) redirect('/user');
  const { messages: { account } } = await getLocale();
  return (
    <main className="min-h-dvh bg-white px-6 pt-[14vh] text-[#1f1f1f] dark:bg-[#202124] dark:text-[#e3e3e3]">
      <section className="mx-auto max-w-sm">
        <div>
          <Link href="/" className="text-base font-medium hover:underline">{site.siteName}</Link>
          <h1 className="mt-7 text-2xl">{account.login}</h1>
        </div>
        <form action={login} className="mt-7 space-y-5">
          {(['username', 'password'] as const).map(field => (
            <label key={field} className="block text-sm">{account[field]}
              <input name={field} required type={field === 'password' ? 'password' : 'text'}
                autoComplete={field === 'password' ? 'current-password' : 'username'}
                className="mt-2 block w-full rounded border border-gray-400 bg-transparent p-3 text-base focus:outline-2 focus:outline-blue-500" />
            </label>
          ))}
          {(await searchParams).error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{account.failure}</p>}
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="text-sm text-blue-700 hover:underline dark:text-blue-300">{account.back}</Link>
            <Submit />
          </div>
        </form>
      </section>
    </main>
  );
}
