'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useSite } from '@/components/SiteProvider';

export function GemPage({ id }: { id: string }) {
  const { data, en, L, N } = useSite();
  const g = data.gems.find((x) => x.id === id) ?? data.gems[0];
  const name = en ? g.en : g.fa;
  const other = en ? g.fa : g.en;
  const { chem, img, raw } = g;
  const note = L(g, 'note');
  const sci = L(g, 'sci') + (en ? '' : ` (${g.sciEn})`);
  const sys = L(g, 'sys');
  const col = L(g, 'col');
  const use = L(g, 'use');
  const mohs = N(g.mohs);
  const mw = `${g.m * 10}%`;
  const sg = N(g.sg);
  const ri = N(g.ri);
  const origins = L(g, 'or').split(en ? /, (?![^(]*\))/ : '، ');
  const imgAlt = en ? `Cut ${g.en}` : `${g.fa} تراش‌خورده`;
  const rawAlt = en ? `Natural ${g.en}` : `${g.fa} طبیعی`;
  const rest = data.gems.filter((x) => x.id !== g.id).map((x) => ({ name: en ? x.en : x.fa, img: x.img, href: `/gem/${x.id}` }));

  return (
    <>
      <section style={{ padding: '36px 0 72px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          <Link href="/encyclopedia" style={{ alignSelf: 'flex-start', minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            <T fa="بازگشت به دانشنامه" en="Back to the encyclopedia" />
          </Link>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))', gap: '48px 64px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h1 className="h" style={{ fontSize: 'clamp(44px,6vw,80px)' }}>{name}</h1>
              <p style={{ margin: '0', font: '600 26px/1.4 Cormorant, Vazirmatn, serif', color: 'var(--gt)' }}>{other}</p>
              <p style={{ margin: '0', fontSize: '18px', maxWidth: '30em', color: 'var(--m1)' }}>{note}</p>
              <div style={{ marginTop: '14px', maxWidth: '520px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--m1)' }}>
                  <span><T fa="سختی موس" en="Mohs hardness" /></span>
                  <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--gt)' }}>{mohs}</span>
                </div>
                <div style={{ position: 'relative', height: '10px', marginTop: '10px', borderRadius: '10px', overflow: 'hidden', background: 'var(--ln)' }}>
                  <div style={{ position: 'absolute', insetBlock: '0', insetInlineStart: '0', width: mw, borderRadius: '10px', background: 'var(--ac)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '13px', color: 'var(--m1)' }}>
                  <span><T fa="۱ تالک" en="1 Talc" /></span>
                  <span><T fa="۱۰ الماس" en="10 Diamond" /></span>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5' }}>
                  <div className="arch" style={{ position: 'absolute', inset: '0', background: '#dcb96e' }} />
                  <div className="arch" style={{ background: 'var(--ad)', position: 'absolute', inset: '2px' }} />
                  <img src={raw} alt={rawAlt} style={{ position: 'absolute', left: '13%', top: '24%', width: '74%', aspectRatio: '1', objectFit: 'contain', filter: 'drop-shadow(0 30px 26px rgba(0,0,0,.5))' }} />
                </div>
                <figcaption style={{ fontSize: '15px', color: 'var(--m1)' }}><T fa="طبیعی" en="Natural" /></figcaption>
              </figure>
              <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5' }}>
                  <div className="arch" style={{ position: 'absolute', inset: '0', background: '#dcb96e' }} />
                  <div className="arch" style={{ background: 'var(--sd)', position: 'absolute', inset: '2px' }} />
                  <img src={img} alt={imgAlt} style={{ position: 'absolute', left: '13%', top: '24%', width: '74%', aspectRatio: '1', objectFit: 'contain', filter: 'drop-shadow(0 30px 26px rgba(0,0,0,.5))' }} />
                </div>
                <figcaption style={{ fontSize: '15px', color: 'var(--m1)' }}><T fa="تراش‌خورده" en="Cut" /></figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))', gap: '48px 64px' }}>
          <div>
            <h2 className="h" style={{ fontSize: '30px', marginBottom: '18px' }}><T fa="مشخصات گوهرشناسی" en="Gemmological data" /></h2>
            <table className="t cd">
              <tbody>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="نام علمی" en="Scientific name" /></th>
                  <td>{sci}</td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="نام تجاری" en="Trade name" /></th>
                  <td>{name}</td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="ترکیب شیمیایی" en="Chemical formula" /></th>
                  <td><span dir="ltr">{chem}</span></td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="ساختار بلوری" en="Crystal system" /></th>
                  <td>{sys}</td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="رنگ" en="Colour" /></th>
                  <td>{col}</td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="سختی موس" en="Mohs hardness" /></th>
                  <td><span dir="ltr">{mohs}</span></td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="وزن مخصوص" en="Specific gravity" /></th>
                  <td><span dir="ltr">{sg}</span></td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="ضریب شکست" en="Refractive index" /></th>
                  <td><span dir="ltr">{ri}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div>
              <h2 className="h" style={{ fontSize: '30px', marginBottom: '14px' }}>
                <T fa="خاستگاه‌های شناخته‌شده" en="Known origins" />
              </h2>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {origins.map((o, idx) => (
                  <li key={idx} style={{ padding: '8px 20px', background: 'var(--pa)', color: 'var(--ah)', fontWeight: 600, borderRadius: '999px' }}>{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h" style={{ fontSize: '30px', marginBottom: '12px' }}>
                <T fa="کاربرد در جواهرسازی" en="Use in jewellery" />
              </h2>
              <p style={{ margin: '0', fontSize: '18px', color: 'var(--m1)', maxWidth: '34em' }}>{use}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link className="b" href="/collection"><T fa="سنگ‌های موجود GID" en="Stones held by GID" /></Link>
              <Link className="b b2" href="/network"><T fa="خاستگاه روی نقشه" en="Origins on the map" /></Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: '8px 0 110px' }}>
        <div className="w">
          <h2 className="h" style={{ fontSize: '30px', marginBottom: '18px' }}><T fa="سنگ‌های دیگر" en="Other stones" /></h2>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', padding: '6px' }}>
            {rest.map((g, idx) => (
              <Link key={idx} href={g.href} className="th" style={{ flex: '1 0 116px', padding: '16px 8px' }}>
                <img src={g.img} alt="" style={{ width: '74px', height: '74px', objectFit: 'contain' }} />
                {g.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
