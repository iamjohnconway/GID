import type { Metadata } from 'next';
import { BlogPage } from '@/components/pages/BlogPage';

export const metadata: Metadata = {
  title: 'وبلاگ',
  description: 'دانستنی‌های سنگ، راهنمای خرید و نگهداری، و داستان گوهرها.',
};

export default function Page() {
  return <BlogPage />;
}
