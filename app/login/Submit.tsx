'use client';

import { useFormStatus } from 'react-dom';
import { useTranslation } from 'react-i18next';

export default function Submit() {
  const { pending } = useFormStatus();
  const { t } = useTranslation();
  return (
    <button type="submit" disabled={pending} className="rounded bg-[#0b57d0] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0842a0] disabled:opacity-60">
      {t(pending ? 'account.pending' : 'account.login')}
    </button>
  );
}
