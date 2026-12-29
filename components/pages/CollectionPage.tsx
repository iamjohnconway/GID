'use client';

import { T } from '@/components/ui/T';
import { StoneGrid } from '@/components/StoneGrid';

export function CollectionPage() {
  return (
    <>
      <section style={{ padding: '72px 0 48px' }}>
        <div className="w">
          <h1 className="h" style={{ fontSize: 'clamp(38px,5vw,64px)' }}><T fa="مجموعهٔ سنگ‌ها" en="The collection" /></h1>
          <p style={{ margin: '14px 0 0', maxWidth: '40em', fontSize: '18px', color: 'var(--m1)', textWrap: 'pretty' }}>
            <T fa="هر سنگ با کد یکتا و شناسنامهٔ دیجیتال خودش عرضه می‌شود. داده‌های این صفحه نمونه‌اند." en="Every stone is offered with its own code and digital passport. The records on this page are samples." />
          </p>
        </div>
      </section>
      <section style={{ padding: '8px 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}><StoneGrid /></div>
      </section>
    </>
  );
}
