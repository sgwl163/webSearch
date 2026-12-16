"use client";

import { createInstance } from 'i18next';
import { useMemo, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import type { getLocale } from '@/app/i18n';

type Props = Awaited<ReturnType<typeof getLocale>> & { children: ReactNode };

export function I18nProvider({ children, lng, messages }: Props) {
  const instance = useMemo(() => {
    const i18n = createInstance();
    void i18n.init({
      lng,
      resources: { [lng]: { translation: messages } },
      fallbackLng: false,
      initAsync: false,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
    return i18n;
  }, [lng, messages]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}

export function saveLanguage(code: string) {
  document.cookie = `i18next=${encodeURIComponent(code)}; path=/; max-age=31536000`;
}
