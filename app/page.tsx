import type { Metadata } from 'next';
import Home from '@/components/search/home';
import { site } from '@/config/Site';

export const metadata: Metadata = {
  title: site.siteTitle,
  description: site.siteDescription,
  keywords: site.siteKeywords,
};

export default Home;
