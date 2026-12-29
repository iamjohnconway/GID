import type { Metadata } from 'next';
import { JourneyPage } from '@/components/pages/JourneyPage';

export const metadata: Metadata = {
  title: 'مسیر یک سنگ',
  description: 'از معدن تا بازار، در پنج پردهٔ متحرک.',
};

export default function Page() {
  return <JourneyPage />;
}
