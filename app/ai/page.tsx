import { Metadata } from 'next';
import ClientPage from '@/components/ai/results';
import { site } from "@/config/Site";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}): Promise<Metadata> {
  const query = (await searchParams).q || '';
  return {
    title: query ? `${query} - AI 模式` : `AI Search`,
    description: query
      ? `AI Search results for "${query}" on ${site.siteName}.`
      : `AI Search for content on ${site.siteName}.`,
  };
}

export default async function AIPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams).q || '';

  return <ClientPage query={query as string} />;
}
