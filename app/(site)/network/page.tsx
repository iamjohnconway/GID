import type { Metadata } from 'next';
import { NetworkPage } from '@/components/pages/NetworkPage';

export const metadata: Metadata = {
  title: 'شبکهٔ تجارت جهانی',
  description: 'تأمین‌کنندگان، بازارها و مسیرهای تجارت سنگ.',
};

export default function Page() {
  return <NetworkPage />;
}
