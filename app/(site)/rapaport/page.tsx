import type { Metadata } from 'next';
import { RapaportPage } from '@/components/pages/RapaportPage';

export const metadata: Metadata = {
  title: 'جدول راپاپورت',
  description: 'جدول قیمت الماس به تفکیک رنگ و پاکی.',
};

export default function Page() {
  return <RapaportPage />;
}
