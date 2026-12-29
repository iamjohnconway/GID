'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useSite } from '@/components/SiteProvider';
import { usePosts } from '@/lib/usePosts';

function MissingPost() {
  return (
    <section style={{ padding: '72px 0 110px' }}>
      <div className="w" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
        <h1 className="h" style={{ fontSize: '32px' }}><T fa="این نوشته پیدا نشد" en="Post not found" /></h1>
        <Link className="b" href="/blog"><T fa="بازگشت به وبلاگ" en="Back to the blog" /></Link>
      </div>
    </section>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const { en } = useSite();
  const posts = usePosts();
  const i = posts.findIndex((p) => p.id === slug);
  const post = posts[i];
  if (!post) return <MissingPost />;

  const an = 'up';
  const nextHref = posts[(i + 1) % posts.length].href;
  const gemHref = `/gem/${post.gemId}`;
  const gemLink = (en ? 'About ' : 'آشنایی با ') + post.gemName;

  return (
    <section style={{ padding: '44px 0 110px' }}>
      <article className={an} style={{ maxWidth: '860px', margin: '0 auto', padding: '0 clamp(18px,4vw,40px)', display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <Link href="/blog" className="ch" style={{ alignSelf: 'flex-start' }}><T fa="بازگشت به وبلاگ" en="Back to the blog" /></Link>
        <div style={{ display: 'flex', gap: '18px', fontSize: '15px' }}>
          <span style={{ color: 'var(--at)', fontWeight: 600 }}>{post.cat}</span>
          <span style={{ color: 'var(--m1)' }}>{post.time}</span>
        </div>
        <h1 className="h" style={{ fontSize: 'clamp(32px,4.4vw,54px)' }}>{post.title}</h1>
        <p style={{ margin: '0', fontSize: '19px', color: 'var(--m1)' }}>{post.sum}</p>
        <div className="cd" style={{ overflow: 'hidden' }}>
          <div style={{ position: 'relative', height: '360px', overflow: 'hidden', background: `radial-gradient(circle at 50% 50%, ${post.halo}, transparent 74%)` }}>
            <img className="gm" src={post.raw} alt="" style={{ position: 'absolute', insetInlineStart: '16%', bottom: '12%', width: '170px', height: '170px', opacity: '.92' }} />
            <img className="gm" src={post.img} alt="" style={{ position: 'absolute', insetInlineEnd: '16%', top: '10%', width: '250px', height: '250px' }} />
          </div>
        </div>
        <div style={{ fontSize: '18px', lineHeight: 2.1 }}>
          {post.body.map((block, idx) =>
            block.heading ? (
              <h2 key={idx} className="h" style={{ fontSize: '25px', margin: '34px 0 6px' }}>{block.text}</h2>
            ) : (
              <p key={idx} style={{ margin: '0 0 14px', textWrap: 'pretty' }}>{block.text}</p>
            ),
          )}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid var(--ln)', paddingTop: '26px' }}>
          <Link href={nextHref} className="b"><T fa="نوشتهٔ بعدی" en="Next post" /></Link>
          <Link className="b b2" href={gemHref}>{gemLink}</Link>
        </div>
      </article>
    </section>
  );
}
