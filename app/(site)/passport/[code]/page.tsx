import type { Metadata } from 'next';
import { PassportPage } from '@/components/pages/PassportPage';
import { defaultData } from '@/lib/data';

type Props = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return defaultData.stones.map((x) => ({ code: x.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const item = defaultData.stones.find((x) => x.code === code);
  return item ? { title: `شناسنامهٔ ${item.varietyFa} ${item.code}`, description: `${item.speciesFa}، ${item.weight} قیراط، تراش ${item.cutFa}` } : {};
}

export default async function Page({ params }: Props) {
  const { code } = await params;
  return <PassportPage initialCode={code} />;
}
