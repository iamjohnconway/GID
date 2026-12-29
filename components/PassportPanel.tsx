'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { T } from '@/components/ui/T';
import { SliderControls } from '@/components/ui/SliderControls';
import { StoneStrip } from '@/components/ui/StoneStrip';
import { usePassport } from '@/lib/usePassport';

export function PassportPanel() {
  const ps = usePassport();

  return (
    <div className="dk ds" style={{ overflow: 'hidden', borderRadius: '44px', padding: 'clamp(24px,4.4vw,60px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))', gap: '40px 56px', alignItems: 'center' }}>
      <span className="ob" aria-hidden="true" style={{ width: '420px', height: '420px', top: '-90px', left: '4%', background: 'radial-gradient(closest-side, rgba(255,150,165,.34), transparent)' }} />
      <span className="ob" aria-hidden="true" style={{ width: '420px', height: '420px', bottom: '-140px', left: '30%', background: 'radial-gradient(closest-side, rgba(255,214,150,.2), transparent)' }} />
      <div style={{ position: 'relative', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}><T fa="شناسنامهٔ دیجیتال" en="The digital passport" /></h2>
        <p style={{ margin: '0', maxWidth: '32em', color: 'var(--m1)', fontSize: '17px' }}>
          <T fa="گونه، وزن، تراش، رنگ، بهسازی و خاستگاه هر سنگ در یک صفحه ثبت می‌شود. هرجا سندی نداریم، همان را می‌نویسیم: «نیازمند تأیید»." en="Species, weight, cut, colour, treatment and origin sit on one page per stone. Where we hold no document yet, the page says so: “to be confirmed”." />
        </p>
        <StoneStrip items={ps.strip} />
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <Link className="b" href={ps.href}><T fa="شناسنامهٔ کامل این سنگ" en="Full passport of this stone" /></Link>
          <SliderControls prev={ps.prev} next={ps.next} count={ps.count} prevLabel="سنگ قبلی / Previous stone" nextLabel="سنگ بعدی / Next stone" />
        </div>
      </div>
      <div className="gz" style={{ position: 'relative', borderRadius: '32px', padding: '14px', overflow: 'hidden' }}>
        <div className={ps.an} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', alignItems: 'stretch' }}>
          <div style={{ flex: '1 1 200px', minHeight: '230px', borderRadius: '22px', background: `radial-gradient(circle at 50% 46%, ${ps.halo}, #f8f9f8 72%), #fff`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', padding: '18px', '--gt': '#80601f' } as CSSProperties}>
            <img className="gm" src={ps.img} alt={ps.variety} style={{ width: '176px', height: '176px' }} />
            <span className="lt" dir="ltr" style={{ fontSize: '19px', lineHeight: 1.3, color: 'var(--gt)' }}>{ps.code}</span>
          </div>
          <dl style={{ flex: '1 1 230px', margin: '0', padding: '10px 14px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="گونه" en="Species" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.species}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="نوع" en="Variety" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.variety}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="وزن" en="Weight" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.weight}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="تراش" en="Cut" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.cut}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="رنگ" en="Color" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.color}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--ln)' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="بهسازی" en="Treatment" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.treat}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', padding: '8px 0' }}>
              <dt style={{ color: 'var(--m1)' }}><T fa="خاستگاه" en="Origin" /></dt>
              <dd style={{ margin: '0', fontWeight: 700, textAlign: 'end' }}>{ps.origin}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
