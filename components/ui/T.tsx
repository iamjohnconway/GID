'use client';

import { useSite } from '@/components/SiteProvider';

/** Bilingual text. */
export function T({ fa, en }: { fa: string; en: string }) {
  return useSite().t(fa, en);
}
