import { cache } from 'react';
import { cookies } from 'next/headers';
import en from '@/lang/en';
import simplified from '@/lang/zh-CN';
import traditional from '@/lang/zh-TW';

const dictionaries = { 'zh-CN': simplified, 'zh-TW': traditional, en };

export const getLocale = cache(async () => {
  const preference = (await cookies()).get('i18next')?.value;
  const lng = preference === 'en' || preference === 'zh-TW' ? preference : 'zh-CN';
  return { lng, messages: dictionaries[lng] };
});
