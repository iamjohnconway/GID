import type { Metadata } from 'next';
import { GemPage } from '@/components/pages/GemPage';
import { defaultData } from '@/lib/data';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return defaultData.gems.map((x) => ({ id: x.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = defaultData.gems.find((x) => x.id === id);
  return item ? { title: item.fa, description: item.noteFa } : {};
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <GemPage id={id} />;
}
