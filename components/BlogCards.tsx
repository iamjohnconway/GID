'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import type { PostView } from '@/lib/usePosts';

export function BlogCards({ posts }: { posts: PostView[] }) {
  return (
    <div className="gd" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(340px,100%), 1fr))', gap: '26px' }}>
      {posts.map((p, idx) => (
        <Link key={idx} href={p.href} className="cd sc bc" style={{ padding: '0', font: '400 16px/1.9 Vazirmatn, Tahoma, sans-serif', textAlign: 'start', cursor: 'pointer' }}>
          <div style={{ position: 'relative', height: '220px', overflow: 'hidden', background: `radial-gradient(circle at 50% 50%, ${p.halo}, transparent 74%)` }}>
            <img className="gm" src={p.raw} alt="" style={{ position: 'absolute', insetInlineStart: '17%', bottom: '12%', width: '104px', height: '104px', opacity: '.92' }} />
            <img className="gm" src={p.img} alt="" style={{ position: 'absolute', insetInlineEnd: '17%', top: '10%', width: '158px', height: '158px' }} />
          </div>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', padding: '18px 26px 24px' }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14px' }}>
              <span style={{ color: 'var(--at)', fontWeight: 600 }}>{p.cat}</span>
              <span style={{ color: 'var(--m1)' }}>{p.time}</span>
            </span>
            <span className="h" style={{ fontSize: '22px', lineHeight: 1.6 }}>{p.title}</span>
            <span style={{ color: 'var(--m1)', fontSize: '15px' }}>{p.sum}</span>
            <span style={{ marginTop: 'auto', paddingTop: '10px', color: 'var(--at)', fontWeight: 600 }}>
              <T fa="خواندن نوشته" en="Read the post" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
