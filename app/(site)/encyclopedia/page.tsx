import type { Metadata } from 'next';
import { EncyclopediaPage } from '@/components/pages/EncyclopediaPage';

export const metadata: Metadata = {
  title: 'دانشنامهٔ سنگ‌ها',
  description: 'نام علمی و تجاری، سختی، خاستگاه و کاربرد سنگ‌ها.',
};

export default function Page() {
  return <EncyclopediaPage />;
}
