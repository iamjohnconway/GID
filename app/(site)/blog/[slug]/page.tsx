import type { Metadata } from 'next';
import { BlogPostPage } from '@/components/pages/BlogPostPage';
import { defaultData } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return defaultData.posts.map((x) => ({ slug: x.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = defaultData.posts.find((x) => x.id === slug);
  return item ? { title: item.tFa, description: item.sFa } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <BlogPostPage slug={slug} />;
}
