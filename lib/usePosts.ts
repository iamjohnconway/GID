import { useSite } from '@/components/SiteProvider';
import { glow } from './data';

export const CATEGORIES = [
  { id: 'know', fa: 'دانستنی‌ها', en: 'Knowledge' },
  { id: 'buy', fa: 'راهنمای خرید', en: 'Buying guide' },
  { id: 'care', fa: 'نگهداری', en: 'Care' },
  { id: 'story', fa: 'داستان سنگ‌ها', en: 'Stories' },
];

export function usePosts() {
  const { data, en, t, L, N, gem } = useSite();
  return data.posts.filter((p) => p.on !== false).map((p) => {
    const g = gem(p.gem);
    const text = L(p, 'b');
    const category = CATEGORIES.find((c) => c.id === p.cat);
    const minutes = Math.max(1, Math.round(text.split(/\s+/).length / 130));
    return {
      id: p.id,
      href: `/blog/${p.id}`,
      title: L(p, 't'),
      sum: L(p, 's'),
      catId: p.cat,
      cat: category ? t(category.fa, category.en) : '',
      time: t(`خواندن: ${N(minutes)} دقیقه`, `${minutes} min read`),
      img: g.img,
      raw: g.raw,
      gemId: g.id,
      gemName: en ? g.en : g.fa,
      halo: glow(p.gem, 0.26),
      body: text.split(/\n+/).filter(Boolean).map((line) => (line.startsWith('## ') ? { heading: true, text: line.slice(3) } : { heading: false, text: line })),
    };
  });
}

export type PostView = ReturnType<typeof usePosts>[number];
