'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useSite } from '@/components/SiteProvider';

export function HardnessScale() {
  const { data, en, N } = useSite();
  const mohs = [...data.gems]
    .sort((a, b) => a.m - b.m)
    .map((g) => ({ name: en ? g.en : g.fa, h: N(g.mohs), img: g.img, href: `/gem/${g.id}` }));

  return (
    <div style={{ overflowX: 'auto', margin: '0 -8px', padding: '8px' }}>
      <div style={{ position: 'relative', minWidth: '940px' }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: '5.500%', right: '5.500%', top: '135px', height: '2px', borderRadius: '2px', background: 'var(--gd)', opacity: '.6' }} />
        <div className="mh" style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(9, minmax(0, 1fr))' }}>
          {mohs.map((m, idx) => (
            <Link key={idx} href={m.href} className="mi" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--tx)', textAlign: 'center' }}>
              <span style={{ height: '116px', display: 'grid', placeItems: 'center' }}>
                <img src={m.img} alt="" style={{ width: '100px', height: '100px', objectFit: 'contain', filter: 'drop-shadow(0 12px 10px rgba(15,25,20,.3))' }} />
              </span>
              <span className="md" aria-hidden="true" style={{ width: '16px', height: '16px', margin: '12px 0 14px', borderRadius: '50%', border: '3px solid var(--gd)', background: 'var(--hl)' }} />
              <span style={{ fontSize: '19px', lineHeight: 1.3, fontWeight: 700, color: 'var(--gt)' }}>{m.h}</span>
              <span style={{ fontSize: '15px', lineHeight: 1.6, fontWeight: 600 }}>{m.name}</span>
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px', padding: '0 2%', fontSize: '14px', color: 'var(--m1)' }}>
          <span><T fa="نرم‌تر" en="Softer" /></span>
          <span><T fa="سخت‌تر" en="Harder" /></span>
        </div>
      </div>
    </div>
  );
}
