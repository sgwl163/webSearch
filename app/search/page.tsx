import { Metadata } from 'next';
import ClientPage from '@/components/search/results';
import { site } from "@/config/Site";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}): Promise<Metadata> {
  const query = (await searchParams).q || '';
  return {
    title: query ? `${query}` : `Search`,
    description: query
      ? `Search results for "${query}" on ${site.siteName}.`
      : `Search for content on ${site.siteName}.`,
  };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams).q || '';

  return <ClientPage query={query as string} />;
}
