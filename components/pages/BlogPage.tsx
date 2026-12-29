'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { BlogCards } from '@/components/BlogCards';
import { useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { CATEGORIES, usePosts } from '@/lib/usePosts';

export function BlogPage() {
  const { en } = useSite();
  const [category, setCategory] = useState('all');
  const all = usePosts();
  const posts = all.filter((p) => category === 'all' || p.catId === category);
  const lead = posts[0];
  const hasLead = Boolean(lead);
  const cats = [
    { id: 'all', fa: 'همه', en: 'All' },
    ...CATEGORIES.filter((c) => all.some((p) => p.catId === c.id)),
  ].map((c) => ({ name: en ? c.en : c.fa, on: category === c.id, pick: () => setCategory(c.id) }));

  return (
    <>
      <section style={{ padding: '72px 0 48px' }}>
        <div className="w">
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,64px)' }}><T fa="وبلاگ GID" en="The GID blog" /></h1>
          <p style={{ margin: '14px 0 0', maxWidth: '40em', fontSize: '18px', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="دانستنی‌های سنگ، راهنمای خرید و نگهداری، و داستان گوهرها." en="Gem knowledge, buying and care guides, and the stories behind the stones." />
          </p>
        </div>
      </section>
      <section style={{ padding: '0 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {cats.map((c, idx) => (
              <button key={idx} type="button" className="ch" aria-pressed={c.on} onClick={c.pick}>{c.name}</button>
            ))}
          </div>
          {hasLead && (
            <div className="dk da" style={{ overflow: 'hidden', borderRadius: '44px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px,100%), 1fr))', alignItems: 'center' }}>
              <span className="ob" aria-hidden="true" style={{ width: '420px', height: '420px', top: '-120px', left: '6%', background: 'radial-gradient(closest-side, rgba(150,240,205,.26), transparent)' }} />
              <div style={{ position: 'relative', padding: 'clamp(26px,4vw,56px)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
                <span style={{ display: 'flex', gap: '18px', fontSize: '14px' }}>
                  <span style={{ color: 'var(--gt)', fontWeight: 600 }}>{lead.cat}</span>
                  <span style={{ color: 'var(--m1)' }}>{lead.time}</span>
                </span>
                <h2 className="h" style={{ fontSize: 'clamp(28px,3.2vw,44px)' }}>{lead.title}</h2>
                <p style={{ margin: '0', fontSize: '17px', color: 'var(--m1)' }}>{lead.sum}</p>
                <Link href={lead.href} className="b"><T fa="خواندن نوشته" en="Read the post" /></Link>
              </div>
              <div className="gz" style={{ position: 'relative', margin: '20px', borderRadius: '30px', overflow: 'hidden' }}>
                <div style={{ position: 'relative', height: '330px', overflow: 'hidden', background: `radial-gradient(circle at 50% 50%, ${lead.halo}, transparent 74%)` }}>
                  <img className="gm" src={lead.raw} alt="" style={{ position: 'absolute', insetInlineStart: '14%', bottom: '12%', width: '150px', height: '150px', opacity: '.92' }} />
                  <img className="gm" src={lead.img} alt="" style={{ position: 'absolute', insetInlineEnd: '14%', top: '10%', width: '226px', height: '226px' }} />
                </div>
              </div>
            </div>
          )}
          <BlogCards posts={posts.slice(1)} />
        </div>
      </section>
    </>
  );
}
