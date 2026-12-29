'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useState, type ChangeEvent } from 'react';
import { useSite } from '@/components/SiteProvider';

const FAMILIES = [
  { id: 'all', fa: 'همه', en: 'All' },
  { id: 'green', fa: 'سبز', en: 'Green' },
  { id: 'red', fa: 'سرخ', en: 'Red' },
  { id: 'blue', fa: 'آبی و بنفش', en: 'Blue & violet' },
  { id: 'clear', fa: 'بی‌رنگ', en: 'Colourless' },
];

export function EncyclopediaPage() {
  const { data, en, L, N } = useSite();
  const [q, setQuery] = useState('');
  const [family, setFamily] = useState('all');
  const needle = q.trim().toLowerCase();
  const setQ = (e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value);

  const list = data.gems
    .filter((g) => (family === 'all' || g.fam === family) && (!needle || [g.fa, g.en, g.sciFa, g.sciEn, g.orFa, g.orEn].join(' ').toLowerCase().includes(needle)))
    .map((g) => ({ name: en ? g.en : g.fa, sci: L(g, 'sci'), mohs: N(g.mohs), img: g.img, raw: g.raw, href: `/gem/${g.id}` }));
  const none = list.length === 0;
  const fams = FAMILIES.map((f) => ({ name: en ? f.en : f.fa, on: family === f.id, pick: () => setFamily(f.id) }));

  return (
    <>
      <section style={{ padding: '72px 0 48px' }}>
        <div className="w">
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,64px)' }}><T fa="دانشنامهٔ سنگ‌ها" en="Gemstone Encyclopedia" /></h1>
          <p style={{ margin: '14px 0 0', maxWidth: '40em', fontSize: '18px', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="نام علمی و تجاری، ساختار، سختی، وزن مخصوص، خاستگاه و کاربرد؛ هر سنگ صفحهٔ خودش را دارد." en="Scientific and trade names, structure, hardness, specific gravity, origins and use. Every stone has its own page." />
          </p>
        </div>
      </section>
      <section style={{ padding: '8px 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 28px', alignItems: 'end' }}>
            <label className="lb" style={{ flex: '1 1 320px', maxWidth: '460px' }}>
              <T fa="جست‌وجوی نام، کانی یا کشور" en="Search by name, mineral or country" />
              <input className="in" type="search" value={q} onChange={setQ} />
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {fams.map((c, idx) => (
                <button key={idx} type="button" className="ch" aria-pressed={c.on} onClick={c.pick}>{c.name}</button>
              ))}
            </div>
          </div>
          <div className="gd" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(340px,100%), 1fr))', gap: '24px' }}>
            {list.map((g, idx) => (
              <Link key={idx} href={g.href} className="cd sc">
                <div style={{ padding: '28px 26px 22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ position: 'relative', height: '220px' }}>
                    <img src={g.raw} alt="" style={{ position: 'absolute', insetInlineEnd: '0', bottom: '0', width: '128px', height: '128px', objectFit: 'contain', opacity: '.95', filter: 'drop-shadow(0 10px 10px rgba(25,35,30,.28))' }} />
                    <img src={g.img} alt="" style={{ position: 'absolute', insetInlineStart: '0', top: '0', width: '196px', height: '196px', objectFit: 'contain', filter: 'drop-shadow(0 18px 16px rgba(25,35,30,.28))' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '12px' }}>
                    <span>
                      <span className="h" style={{ display: 'block', fontSize: '25px' }}>{g.name}</span>
                      <span style={{ fontSize: '14px', color: 'var(--m1)' }}>{g.sci}</span>
                    </span>
                    <span style={{ textAlign: 'end', fontSize: '13px', color: 'var(--m1)' }}>
                      <T fa="سختی موس" en="Mohs" />
                      <br />
                      <span style={{ fontWeight: 700, fontSize: '20px', color: 'var(--gt)' }}>{g.mohs}</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {none && (
            <p style={{ margin: '0', padding: '40px 0', textAlign: 'center', color: 'var(--m1)' }}>
              <T fa="سنگی با این مشخصات در دانشنامه نیست. نام یا کشور دیگری را امتحان کنید." en="No stone matches. Try another name or country." />
            </p>
          )}
        </div>
      </section>
    </>
  );
}
