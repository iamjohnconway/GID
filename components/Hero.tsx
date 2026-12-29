'use client';
import { publicPath } from '@/lib/publicPath';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useSite } from '@/components/SiteProvider';

export function Hero() {
  const { hero } = useSite();

  return (
    <section className="hr" style={{ position: 'relative', padding: '0' }}>
      <span className="ob" aria-hidden="true" style={{ width: '420px', height: '420px', top: '40px', left: '24%', background: 'radial-gradient(closest-side, var(--o1), transparent)' }} />
      <span className="ob" aria-hidden="true" style={{ width: '420px', height: '420px', top: '260px', left: '2%', background: 'radial-gradient(closest-side, var(--o2), transparent)' }} />
      <div className="w" style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))', gap: '40px 64px', alignItems: 'center', paddingTop: '56px', paddingBottom: '88px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
          <h1 className="h" style={{ fontSize: 'clamp(40px,5.2vw,72px)', whiteSpace: 'pre-line' }}>{hero}</h1>
          <p style={{ margin: '0', fontSize: '18px', maxWidth: '31em', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="GID سنگ‌های قیمتی و زینتی و جواهر را می‌شناسد، مستند می‌کند و میان معدن و بازار جابه‌جا می‌کند؛ با همان وسواسی که گوهرشناسان این سرزمین قرن‌ها به فیروزه و عقیق داشته‌اند." en="GID identifies, documents, imports and exports gemstones and jewellery, with the care Iranian gem masters have long given to turquoise and agate." />
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <Link className="b" href="/collection"><T fa="دیدن مجموعه" en="View the collection" /></Link>
            <Link className="b b2" href="/passport/GID-0001"><T fa="نمونهٔ شناسنامهٔ دیجیتال" en="Sample digital passport" /></Link>
          </div>
        </div>
        <div style={{ position: 'relative', maxWidth: '440px', width: '100%', margin: '0 auto', aspectRatio: '460 / 580', filter: 'drop-shadow(0 40px 40px rgba(40,20,20,.24))' }}>
          <div className="arch" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(170deg,#f3dba2,#c9a050 55%,#e8c887)' }} />
          <div className="arch vs" style={{ position: 'absolute', inset: '3px' }} />
          <div className="arch" style={{ position: 'absolute', inset: '20px', background: 'rgba(240,215,151,.7)' }} />
          <div className="arch vs" style={{ position: 'absolute', inset: '21px' }} />
          <img className="fl" src={publicPath('/images/emerald.webp')} alt="زمرد با تراش زمردی / Emerald, emerald cut" style={{ position: 'absolute', left: '13%', top: '20%', width: '74%', filter: 'drop-shadow(0 40px 34px rgba(0,0,0,.6))' }} />
          <svg className="gx" viewBox="0 0 24 24" width="46" height="46" aria-hidden="true" style={{ position: 'absolute', left: '62%', top: '30%' }}>
            <path d="M12 0C12.800 8 16 11.200 24 12 16 12.800 12.800 16 12 24 11.200 16 8 12.800 0 12 8 11.200 11.200 8 12 0Z" fill="#fff" />
          </svg>
          <div className="gz" style={{ position: 'absolute', bottom: '8%', left: '11%', right: '11%', padding: '12px 24px', borderRadius: '999px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '17px', fontWeight: 700 }}><T fa="زمرد" en="Emerald" /></span>
            <span className="lt" dir="ltr" style={{ fontSize: '22px', lineHeight: 1.2, color: '#f7e3b3' }}>3.25 ct</span>
          </div>
        </div>
      </div>
    </section>
  );
}
