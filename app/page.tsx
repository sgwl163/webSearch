import ClientPage from '@/components/search/home';
import { Metadata } from 'next';
import { site } from "@/config/Site";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: site.siteTitle,
    description: site.siteDescription,
    keywords: site.siteKeywords,
  };
}

export default async function Home() {
  return <ClientPage />;
}