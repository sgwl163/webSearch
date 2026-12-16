import Link from 'next/link';
import { ArrowDown, BookOpen, Search } from 'lucide-react';
import { getLocale } from '@/app/i18n';
import { getAdsInfo, isAdsInfo } from '@/api/webSearch/ads';
import { ApplicationForm } from '@/components/ads/ApplicationForm';

export async function generateMetadata() {
  const { messages: { promotion } } = await getLocale();
  return { title: promotion.title, description: promotion.intro };
}

export default async function AdsPage() {
  const [{ messages: { promotion: text, nav } }, { code, data }] = await Promise.all([getLocale(), getAdsInfo()]);
  const info = code === 0 && isAdsInfo(data) ? data : undefined;
  return <main className="min-h-screen bg-white text-slate-900 dark:bg-[#202124] dark:text-slate-100">
    <div className="mx-auto max-w-5xl space-y-14 px-5 pt-6 pb-20 sm:px-10">
      <nav className="flex items-center justify-between text-sm font-medium">
        <Link className="flex items-center gap-2 hover:underline" href="/"><Search size={18} />{nav.search}</Link>
        <Link className="hover:underline" href="/privacy">{text.privacy}</Link>
      </nav>
      <header className="rounded-3xl bg-blue-50 p-7 sm:p-12 dark:bg-blue-950/40">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{text.title}</h1>
        <p className="my-6 max-w-xl text-lg leading-relaxed">{text.intro}</p>
        <a className="inline-flex items-center gap-3 rounded-full bg-blue-700 px-6 py-3 font-medium text-white hover:bg-blue-800" href="#apply">{text.apply}<ArrowDown size={18} /></a>
      </header>
      <section>
        <h2 className="mb-6 text-2xl font-semibold">{text.placements}</h2>
        <div className="grid gap-5 md:grid-cols-[1.5fr_1fr]">
          {(['top','side'] as const).map(slot => <article key={slot} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-600">
            <h3 className="mb-5 flex flex-wrap justify-between gap-2 font-medium">{text[slot]}<span className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-700">{text.example}</span></h3>
            {slot === 'side' && <div className="mb-4 grid h-24 place-items-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100"><BookOpen size={42} aria-hidden /></div>}
            <p className="text-sm"><strong>{text.label}</strong> · {text.sampleBrand} · example.com</p>
            <p className="my-2 text-lg text-blue-800 dark:text-blue-300">{text.sampleTitle}</p>
            <p className="text-sm">{text.sampleBody}</p>
          </article>)}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">{text.process}</h2>
        <ol className="my-6 grid gap-6 sm:grid-cols-3">
          {[text.step1, text.step2, text.step3].map((step, i) => <li key={step} className="flex gap-3 leading-7"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-900">{i + 1}</span>{step}</li>)}
        </ol>
        <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{text.assets}</p>
      </section>
      <section>
        <h2 className="mb-5 text-2xl font-semibold">{text.faq}</h2>
        {[[text.q1,text.a1],[text.q2,text.a2]].map(([q,a]) => <details className="border-b border-slate-200 py-4 dark:border-slate-600" key={q}>
          <summary className="cursor-pointer font-medium">{q}</summary><p className="mt-3 leading-7">{a}</p>
        </details>)}
      </section>
      <section id="apply" tabIndex={-1} className="scroll-mt-8 rounded-3xl bg-slate-50 p-6 sm:p-10 dark:bg-slate-800">
        <h2 className="mb-6 text-2xl font-semibold">{text.apply}</h2>
        {info?.applyOpen ? <ApplicationForm /> : <p className="break-words">{info ? text.closed : text.unavailable} {info?.contact}</p>}
      </section>
    </div>
  </main>;
}
