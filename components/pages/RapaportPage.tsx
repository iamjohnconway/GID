'use client';

import { T } from '@/components/ui/T';
import { RapaportTable } from '@/components/RapaportTable';

export function RapaportPage() {
  return (
    <>
      <section style={{ padding: '72px 0 48px' }}>
        <div className="w">
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,64px)' }}><T fa="جدول راپاپورت" en="Rapaport price list" /></h1>
          <p style={{ margin: '14px 0 0', maxWidth: '40em', fontSize: '18px', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="اعداد این صفحه ساختگی‌اند و فقط شکل جدول را نشان می‌دهند. جدول اصلی پس از دریافت مجوز بارگذاری می‌شود." en="The figures here are invented and only show how the table works. The real list is added once licensed." />
          </p>
        </div>
      </section>
      <section style={{ padding: '0 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}><RapaportTable /></div>
      </section>
    </>
  );
}
