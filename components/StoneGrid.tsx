'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useStoneList } from '@/lib/useStoneList';

export function StoneGrid() {
  const list = useStoneList();

  return (
    <div className="gd" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px,100%), 1fr))', gap: '26px' }}>
      {list.map((s, idx) => (
        <Link key={idx} href={s.href} className="cd sc">
          <div style={{ position: 'relative', height: '316px', display: 'grid', placeItems: 'center', background: `radial-gradient(circle at 50% 46%, ${s.halo}, transparent 64%)` }}>
            <span aria-hidden="true" style={{ position: 'absolute', bottom: '26px', left: '28%', right: '28%', height: '20px', borderRadius: '50%', background: `radial-gradient(closest-side, ${s.floor}, transparent)` }} />
            <img className="gm" src={s.img} alt="" style={{ position: 'relative', width: '228px', height: '228px' }} />
            <svg className="gx" viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" style={{ position: 'absolute', left: '60%', top: '24%', animationDelay: s.dl }}>
              <path d="M12 0C12.800 8 16 11.200 24 12 16 12.800 12.800 16 12 24 11.200 16 8 12.800 0 12 8 11.200 11.200 8 12 0Z" fill="#fff" />
            </svg>
            <span className="lt" dir="ltr" style={{ position: 'absolute', top: '18px', left: '22px', fontSize: '17px', lineHeight: 1.6, color: 'var(--gt)' }}>{s.code}</span>
          </div>
          <div style={{ padding: '6px 26px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
              <span className="h" style={{ fontSize: '25px' }}>{s.name}</span>
              <span style={{ fontWeight: 600, color: 'var(--gt)' }}>{s.weight}</span>
            </div>
            <span style={{ color: 'var(--m1)' }}>{s.sub}</span>
            <span style={{ marginTop: '12px', paddingTop: '14px', borderTop: '1px solid var(--ln)', color: 'var(--at)', fontWeight: 600 }}>
              <T fa="دیدن شناسنامه" en="View passport" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
