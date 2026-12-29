'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { Hero } from '@/components/Hero';
import { StoneGrid } from '@/components/StoneGrid';
import { PassportPanel } from '@/components/PassportPanel';
import { HardnessScale } from '@/components/HardnessScale';
import { TradeNetwork } from '@/components/TradeNetwork';
import { RapaportTable } from '@/components/RapaportTable';
import { BlogCards } from '@/components/BlogCards';
import { Caravan } from '@/components/Caravan';
import { usePosts } from '@/lib/usePosts';

export function HomePage() {
  const posts = usePosts().slice(0, 3);

  return (
    <>
      <Hero />
      <section style={{ padding: '24px 0 72px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}><T fa="مجموعهٔ سنگ‌ها" en="The collection" /></h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="هر سنگ با کد یکتا و شناسنامهٔ دیجیتال خودش عرضه می‌شود." en="Every stone is offered with its own code and digital passport." />
              </p>
            </div>
            <Link className="b b2" href="/collection"><T fa="همهٔ مجموعه" en="Full collection" /></Link>
          </div>
          <StoneGrid />
        </div>
      </section>
      <section style={{ padding: '56px 0' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}><PassportPanel /></div>
      </section>
      <section style={{ padding: '72px 0 56px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}>
                <T fa="دانشنامهٔ سنگ‌ها، به ترتیب سختی" en="The encyclopedia, ordered by hardness" />
              </h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="هر سنگ روی خط‌کش موس جای خودش را دارد. یکی را بردارید تا صفحه‌اش باز شود." en="Each stone has its place on the Mohs scale. Pick one to open its page." />
              </p>
            </div>
            <Link className="b b2" href="/encyclopedia"><T fa="همهٔ سنگ‌ها" en="All stones" /></Link>
          </div>
          <HardnessScale />
        </div>
      </section>
      <section style={{ padding: '56px 0' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}><T fa="شبکهٔ تجارت جهانی" en="Global trade network" /></h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="از معدن‌های شرق و جنوب آفریقا تا تهران و بازارهای چین؛ هر مسیر را روی نقشه دنبال کنید." en="From mines in eastern and southern Africa to Tehran and the markets of China. Follow each route on the map." />
              </p>
            </div>
          </div>
          <TradeNetwork />
        </div>
      </section>
      <section style={{ padding: '72px 0' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}>
                <T fa="جدول هفتگی راپاپورت" en="Weekly Rapaport list" />
              </h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="جدول قیمت الماس به تفکیک رنگ و پاکی. اعداد این جدول ساختگی‌اند و فقط شکل آن را نشان می‌دهند." en="Diamond prices by colour and clarity. The figures here are invented and only show how the table works." />
              </p>
            </div>
          </div>
          <RapaportTable />
        </div>
      </section>
      <section style={{ padding: '56px 0' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}><T fa="وبلاگ GID" en="The GID blog" /></h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="دانستنی‌های سنگ، راهنمای خرید و نگهداری، و داستان گوهرها." en="Gem knowledge, buying and care guides, and the stories behind the stones." />
              </p>
            </div>
            <Link className="b b2" href="/blog"><T fa="همهٔ نوشته‌ها" en="All posts" /></Link>
          </div>
          <BlogCards posts={posts} />
        </div>
      </section>
      <section style={{ padding: '56px 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '20px' }}>
            <div style={{ maxWidth: '40em' }}>
              <h2 className="h" style={{ fontSize: 'clamp(30px,3.4vw,46px)' }}>
                <T fa="پردهٔ نقالی: مسیر یک سنگ" en="A stone’s journey, told on a painted curtain" />
              </h2>
              <p style={{ margin: '10px 0 0', color: 'var(--m1)', fontSize: '17px', textWrap: 'pretty' }}>
                <T fa="استخراج، شناسایی، تراش، مستندسازی و تجارت؛ در پنج پردهٔ متحرک." en="Extraction, identification, cutting, documentation and trade, in five animated scenes." />
              </p>
            </div>
            <Link className="b" href="/journey"><T fa="تماشای پرده‌ها" en="Watch the scenes" /></Link>
          </div>
          <Caravan />
        </div>
      </section>
    </>
  );
}
