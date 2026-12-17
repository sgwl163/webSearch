'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function RetrySearchButton({ label }: { label: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button type="button" variant="outline" size="lg" disabled={pending} aria-busy={pending}
      onClick={() => startTransition(() => router.refresh())}>
      <RotateCw aria-hidden="true" className={pending ? 'motion-safe:animate-spin' : undefined} />
      {label}
    </Button>
  );
}
