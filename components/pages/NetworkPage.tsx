'use client';

import { T } from '@/components/ui/T';
import { TradeNetwork } from '@/components/TradeNetwork';

export function NetworkPage() {
  return (
    <>
      <section style={{ padding: '72px 0 48px' }}>
        <div className="w">
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,64px)' }}><T fa="شبکهٔ تجارت جهانی" en="Global trade network" /></h1>
          <p style={{ margin: '14px 0 0', maxWidth: '40em', fontSize: '18px', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="از معدن تا بازار. کشورها و مسیرهای این نقشه نمونه‌اند و از پنل مدیر تغییر می‌کنند." en="From mine to market. The countries and routes here are samples and can be changed in the admin panel." />
          </p>
        </div>
      </section>
      <section style={{ padding: '0 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}><TradeNetwork /></div>
      </section>
    </>
  );
}
