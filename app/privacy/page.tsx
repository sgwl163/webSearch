import Link from 'next/link';
import { getLocale } from '@/app/i18n';
import { site } from '@/config/Site';

export async function generateMetadata() {
  const { messages: { promotion } } = await getLocale();
  return { title: promotion.privacy };
}

export default async function PrivacyPage() {
  const { messages: { promotion: text, nav } } = await getLocale();
  return <main className="min-h-screen bg-white text-slate-900 dark:bg-[#202124] dark:text-slate-100">
    <div className="mx-auto max-w-3xl space-y-9 px-6 py-10 sm:py-16">
      <nav className="flex justify-between text-sm"><Link href="/" className="underline">{nav.home}</Link><Link href="/ads" className="underline">{text.title}</Link></nav>
      <h1 className="text-4xl font-semibold">{text.privacy}</h1>
      {(['history', 'quality', 'events', 'applications'] as const).map(topic => <section key={topic}>
        <h2 className="mb-2 text-xl font-semibold">{text[topic]}</h2>
        <p className="leading-8 text-slate-600 dark:text-slate-300">{text[`${topic}Text`]}</p>
      </section>)}
      {site.email && <a className="text-blue-700 underline dark:text-blue-300" href={`mailto:${site.email}`}>{site.email}</a>}
    </div>
  </main>;
}
