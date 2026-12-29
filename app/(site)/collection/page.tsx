import type { Metadata } from 'next';
import { CollectionPage } from '@/components/pages/CollectionPage';

export const metadata: Metadata = {
  title: 'مجموعهٔ سنگ‌ها',
  description: 'هر سنگ با کد یکتا و شناسنامهٔ دیجیتال خودش عرضه می‌شود.',
};

export default function Page() {
  return <CollectionPage />;
}
