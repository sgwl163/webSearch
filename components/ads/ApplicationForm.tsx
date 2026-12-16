'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { submitAdsApplication, validateAdsApplication } from '@/api/webSearch/ads';

const field = 'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base dark:border-slate-600 dark:bg-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500';

export function ApplicationForm() {
  const { t } = useTranslation();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState('');
  const requestId = useRef('');
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const values = new FormData(event.currentTarget);
    const text = (key: string) => String(values.get(key) ?? '').trim();
    requestId.current ||= crypto.randomUUID();
    const application = {
      brand: text('brand'), website: text('website'), contact: text('contact'), slot: text('slot'),
      keywords: text('keywords'), notes: text('notes'), consent: values.has('consent'), requestId: requestId.current,
    };
    if (!validateAdsApplication(application)) return setError('promotion.invalid');
    submitting.current = true;
    setPending(true);
    setError('');
    try {
      const { code, data } = await submitAdsApplication(application);
      if (code === 0 && data?.receipt) setReceipt(data.receipt);
      else setError('promotion.failed');
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  if (receipt) return <div role="status" className="space-y-3">
    <p>{t('promotion.accepted')}</p>
    <p>{t('promotion.receipt')} <code className="break-all font-semibold">{receipt}</code></p>
  </div>;

  return <form method="post" onSubmit={submit} onChange={() => { requestId.current = ''; setError(''); }}>
    <fieldset disabled={pending} className="grid gap-5 text-sm sm:grid-cols-2">
      <label>{t('promotion.brand')}<input required name="brand" autoComplete="organization" maxLength={100} className={field} /></label>
      <label>{t('promotion.website')}<input required name="website" autoComplete="url" type="url" placeholder="https://example.com" maxLength={1000} className={field} /></label>
      <label>{t('promotion.contact')}<input required name="contact" maxLength={150} className={field} /></label>
      <label>{t('promotion.slot')}<select required name="slot" defaultValue="both" className={field}>
        {['both', 'top', 'side'].map(slot => <option key={slot} value={slot}>{t(`promotion.${slot}`)}</option>)}
      </select></label>
      <label className="sm:col-span-2">{t('promotion.keywords')}<input name="keywords" maxLength={300} className={field} /></label>
      <label className="sm:col-span-2">{t('promotion.notes')}<textarea name="notes" rows={3} maxLength={500} className={field} /></label>
      <div className="sm:col-span-2">
        <label><input type="checkbox" name="consent" required className="me-2 size-4 align-middle" />{t('promotion.consent')}</label>{' '}
        <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">{t('promotion.privacy')}</Link>
      </div>
      {error && <p role="alert" className="text-red-700 dark:text-red-300 sm:col-span-2">{t(error)}</p>}
      <button type="submit" className="w-fit rounded-full bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{t(pending ? 'promotion.pending' : 'promotion.submit')}</button>
    </fieldset>
  </form>;
}
