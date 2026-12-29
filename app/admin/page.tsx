import type { Metadata } from 'next';
import { AdminPage } from '@/components/pages/AdminPage';

export const metadata: Metadata = { title: 'پنل مدیر', robots: { index: false, follow: false } };

// WARNING: this page has no login yet. Put it behind authentication before going live.
export default function Page() {
  return <AdminPage />;
}
