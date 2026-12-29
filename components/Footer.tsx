'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { Diamond } from '@/components/ui/Diamond';
import { useSite } from '@/components/SiteProvider';
import { NAV } from '@/lib/nav';

export function Footer() {
  const { wa, addr } = useSite();

  return (
    <footer className="dk da ft" style={{ overflow: 'hidden', borderRadius: '44px 44px 0 0', minHeight: '440px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div dir="ltr" aria-hidden="true" style={{ position: 'absolute', inset: '0', display: 'grid', placeItems: 'center', font: '400 clamp(170px,29vw,430px)/1 CinzelDeco, Cormorant, serif', color: '#fff', opacity: '.09', whiteSpace: 'nowrap', pointerEvents: 'none' }}>GID</div>
      <div className="w" style={{ position: 'relative', width: '100%', paddingTop: '60px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '32px 64px' }}>
        <div style={{ maxWidth: '22em' }}>
          <Diamond size={46} color="#fff" />
          <p style={{ margin: '14px 0 0', color: 'var(--m1)', fontSize: '16px', textWrap: 'balance' }}>
            <T fa="گوهرشناسی، واردات و صادرات سنگ‌های قیمتی، زینتی و جواهر" en="Gemology, import and export of gemstones and jewellery" />
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 56px', fontSize: '15px', color: 'var(--m1)' }}>
          <div>
            <T fa="واتساپ" en="WhatsApp" />
            <br />
            <span dir="ltr" style={{ color: '#fff', fontWeight: 600 }}>{wa}</span>
          </div>
          <div>
            <T fa="نشانی" en="Address" />
            <br />
            <span style={{ color: '#fff', fontWeight: 600 }}>{addr}</span>
          </div>
        </div>
      </div>
      <div className="w" style={{ position: 'relative', width: '100%', paddingBottom: '26px' }}>
        <div style={{ borderTop: '1px solid var(--ln)', paddingTop: '14px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0 28px', fontSize: '15px' }}>
          <nav aria-label="پیوندهای پایین صفحه / Footer" style={{ display: 'flex', flexWrap: 'wrap', gap: '0 28px' }}>
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', minHeight: '44px', color: '#fff' }}>
                <T fa={item.fa} en={item.en} />
              </Link>
            ))}
          </nav>
          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', minHeight: '44px', color: 'var(--gt)' }}>
            <T fa="ورود مدیر" en="Admin" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
