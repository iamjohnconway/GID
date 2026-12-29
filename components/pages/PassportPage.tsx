'use client';
import { publicPath } from '@/lib/publicPath';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { Diamond } from '@/components/ui/Diamond';
import { SliderControls } from '@/components/ui/SliderControls';
import { StoneStrip } from '@/components/ui/StoneStrip';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSite } from '@/components/SiteProvider';
import { usePassport } from '@/lib/usePassport';

type ViewId = 'cut' | 'green' | 'raw';
type QuoteForm = { name: string; contact: string; country: string; qty: string; msg: string };
const EMPTY_FORM: QuoteForm = { name: '', contact: '', country: '', qty: '', msg: '' };

export function PassportPage({ initialCode }: { initialCode: string }) {
  const { L, t, gem, submitQuote } = useSite();
  const ps = usePassport(initialCode, true);
  const { stone, code, species, variety, weight, cut, color, treat, origin, img } = ps;
  const [view, setView] = useState<ViewId>('cut');
  const [checked, setChecked] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setForm] = useState<QuoteForm>(EMPTY_FORM);

  // Changing the stone resets the picture, the report check and the form status.
  useEffect(() => {
    setView('cut');
    setChecked(false);
    setSent(false);
  }, [code]);

  const g = gem(stone.gem);
  const allViews: { id: ViewId; name: string; img: string; bg: string }[] = [
    { id: 'cut', name: t('روی مخمل سرخ', 'On red velvet'), img: g.img, bg: 'fr' },
    { id: 'green', name: t('روی مخمل سبز', 'On green velvet'), img: g.img, bg: 'fg' },
    { id: 'raw', name: t('نمونهٔ خام', 'Rough example'), img: g.raw, bg: 'fg' },
  ];
  const current = allViews.find((x) => x.id === view) ?? allViews[0];
  const big = current.img;
  const bg = current.bg;
  const alt = L(stone, 'variety');
  const views = allViews.map((x) => ({ ...x, on: x.id === view, pick: () => setView(x.id) }));

  const hasReport = Boolean(stone.report);
  const noReport = !hasReport;
  const report = stone.report || t('ثبت نشده', 'Not on file');
  const lab = stone.lab || t('ثبت نشده', 'Not on file');
  const verify = noReport
    ? t('در انتظار گزارش', 'Awaiting report')
    : checked
      ? t('این شماره نمونه است و در هیچ آزمایشگاهی ثبت نشده', 'This is a sample number and is not registered with any laboratory')
      : t('بررسی نشده', 'Not checked yet');
  const check = () => setChecked(true);

  const field = (key: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...f, [key]: e.target.value });
  const set = { name: field('name'), contact: field('contact'), country: field('country'), qty: field('qty'), msg: field('msg') };
  const open = !sent;
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (submitQuote({ ...f, code })) setSent(true);
  };

  return (
    <>
      <section style={{ padding: '36px 0 72px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 24px', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link href="/collection" style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }}>
              <T fa="بازگشت به مجموعه" en="Back to the collection" />
            </Link>
            <span dir="ltr" style={{ font: '600 24px/1 Cormorant, serif', color: 'var(--gt)' }}>{code}</span>
          </div>
          <div className="cd" style={{ padding: '16px 20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px' }}>
            <div style={{ flex: '999 1 560px', minWidth: '0' }}><StoneStrip items={ps.strip} /></div>
            <div style={{ flex: '1 0 auto', display: 'flex', justifyContent: 'center' }}>
              <SliderControls prev={ps.prev} next={ps.next} count={ps.count} prevLabel="سنگ قبلی / Previous stone" nextLabel="سنگ بعدی / Next stone" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px,100%), 1fr))', gap: '40px 56px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className={bg} style={{ position: 'relative', aspectRatio: '1', borderRadius: '36px', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
                <img className={ps.an} src={big} alt={alt} style={{ width: '66%', aspectRatio: '1', objectFit: 'contain', filter: 'drop-shadow(0 40px 32px rgba(0,0,0,.6))' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                {views.map((w, idx) => (
                  <button key={idx} type="button" aria-pressed={w.on} onClick={w.pick} className="ch" style={{ minHeight: '68px', padding: '6px 14px', fontSize: '14px' }}>
                    <img src={w.img} alt="" style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                    {w.name}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <h1 className="h" style={{ fontSize: 'clamp(40px,5vw,64px)' }}>{variety}</h1>
              <div className="cd" style={{ borderRadius: '28px', overflow: 'hidden' }}>
                <table className="t">
                  <tbody>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="گونه" en="Species" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Species" en="گونه" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px' }}>{species}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="نوع" en="Variety" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Variety" en="نوع" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px' }}>{variety}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="وزن" en="Weight" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Weight" en="وزن" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px' }}>{weight}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="تراش" en="Cut" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}><T fa="Cut" en="تراش" /></span>
                      </th>
                      <td style={{ fontSize: '17px' }}>{cut}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="رنگ" en="Color" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Color" en="رنگ" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px' }}>{color}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="بهسازی" en="Treatment" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Treatment" en="بهسازی" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px', color: 'var(--gt)' }}>{treat}</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ width: '40%' }}>
                        <span style={{ display: 'block' }}><T fa="خاستگاه" en="Origin" /></span>
                        <span style={{ font: '600 15px/1.3 Cormorant, Vazirmatn, serif', color: 'var(--m1)' }}>
                          <T fa="Origin" en="خاستگاه" />
                        </span>
                      </th>
                      <td style={{ fontSize: '17px', color: 'var(--gt)' }}>{origin}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <a className="b" href="#quote" style={{ alignSelf: 'flex-start' }}>
                <T fa="استعلام قیمت تجاری" en="Request commercial quotation" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))', gap: '56px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 className="h" style={{ fontSize: 'clamp(26px,2.6vw,34px)' }}><T fa="گزارش آزمایشگاه" en="Laboratory Report" /></h2>
            <table className="t cd">
              <tbody>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="شمارهٔ گزارش" en="Report number" /></th>
                  <td><span dir="auto">{report}</span></td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="آزمایشگاه صادرکننده" en="Issuing laboratory" /></th>
                  <td><span dir="auto">{lab}</span></td>
                </tr>
                <tr>
                  <th scope="row" style={{ color: 'var(--m1)', width: '38%' }}><T fa="وضعیت اصالت" en="Report status" /></th>
                  <td><span role="status">{verify}</span></td>
                </tr>
              </tbody>
            </table>
            {hasReport && (
              <button type="button" className="b b2" style={{ alignSelf: 'flex-start' }} onClick={check}>
                <T fa="بررسی اصالت گزارش" en="Verify this report" />
              </button>
            )}
            {noReport && (
              <p style={{ margin: '0', color: 'var(--m1)' }}>
                <T fa="برای این سنگ هنوز گزارشی ثبت نشده است. در صورت نیاز، پیش از خرید برای آزمایشگاه مورد توافق فرستاده می‌شود." en="No report is on file for this stone yet. On request it can go to an agreed laboratory before purchase." />
              </p>
            )}
          </div>
          <form id="quote" className="dk ds" onSubmit={send} style={{ borderRadius: '28px', padding: 'clamp(22px,3vw,40px)', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <h2 className="h" style={{ fontSize: 'clamp(26px,2.6vw,34px)' }}>
              <T fa="استعلام قیمت تجاری" en="Request commercial quotation" />
            </h2>
            {sent && (
              <p role="status" style={{ margin: '0', fontSize: '18px' }}>
                <T fa="استعلام شما ثبت شد و در پنل مدیر دیده می‌شود. پاسخ از همان راه تماسی که نوشتید می‌آید." en="Your request is recorded and visible in the admin panel. The reply will come through the contact you gave." />
              </p>
            )}
            {open && (
              <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px,100%), 1fr))', gap: '16px' }}>
                <label className="lb">
                  <T fa="نام و شرکت" en="Name and company" />
                  <input className="in" required value={f.name} onChange={set.name} />
                </label>
                <label className="lb">
                  <T fa="ایمیل یا واتساپ" en="Email or WhatsApp" />
                  <input className="in" required dir="auto" value={f.contact} onChange={set.contact} />
                </label>
                <label className="lb">
                  <T fa="کشور مقصد" en="Destination country" />
                  <input className="in" value={f.country} onChange={set.country} />
                </label>
                <label className="lb">
                  <T fa="تعداد مورد نیاز" en="Quantity needed" />
                  <input className="in" inputMode="numeric" value={f.qty} onChange={set.qty} />
                </label>
              </div>
              <label className="lb">
                <T fa="توضیح" en="Details" />
                <textarea className="in" rows={3} value={f.msg} onChange={set.msg}></textarea>
              </label>
              <button type="submit" className="b" style={{ alignSelf: 'flex-start' }}><T fa="ارسال استعلام" en="Send request" /></button>
              </>
            )}
          </form>
        </div>
      </section>
      <section style={{ padding: '24px 0 110px' }}>
        <div className="w" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <h2 className="h" style={{ fontSize: 'clamp(26px,2.6vw,34px)' }}><T fa="نمونهٔ چاپی شناسنامه" en="The printed passport" /></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px,100%), 1fr))', maxWidth: '1080px', width: '100%', margin: '0 auto', boxShadow: '0 50px 80px -40px rgba(30,40,35,.55)', borderRadius: '32px', overflow: 'hidden' }}>
            <div className="va" style={{ minHeight: '460px', padding: '30px', display: 'flex' }}>
              <div style={{ flex: 1, border: '1px solid #dcb96e', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', textAlign: 'center' }}>
                <Diamond size={120} color="#dcb96e" strokeWidth={0.9} />
                <span style={{ font: '700 52px/1 Cormorant, serif', letterSpacing: '10px', color: '#f0d797', paddingInlineStart: '10px' }} dir="ltr">GID</span>
                <span style={{ fontSize: '21px', fontWeight: 600, color: '#f0d797' }}>شناسنامهٔ سنگ</span>
              </div>
            </div>
            <div style={{ background: '#fffdf8', color: '#17211d', padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ width: '170px', height: '200px', flex: 'none', display: 'grid', placeItems: 'center', borderRadius: '22px', background: `radial-gradient(circle at 50% 46%, ${ps.halo}, #f8f9f8 72%), #fff` }}>
                  <img src={img} alt="عکس نمونهٔ سنگ / Sample photo of the stone" style={{ width: '132px', height: '132px', objectFit: 'contain', filter: 'drop-shadow(0 14px 12px rgba(25,35,30,.28))' }} />
                </div>
                <dl style={{ margin: '0', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 16px', alignContent: 'start', alignItems: 'baseline' }}>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="کد" en="Code" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}><span dir="ltr">{code}</span></dd>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="گونه" en="Species" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}>{species}</dd>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="نوع" en="Variety" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}>{variety}</dd>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="وزن" en="Weight" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}>{weight}</dd>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="تراش" en="Cut" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}>{cut}</dd>
                  <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="رنگ" en="Color" /></dt>
                  <dd style={{ margin: '0', fontWeight: 500 }}>{color}</dd>
                </dl>
              </div>
              <dl style={{ margin: '0', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 16px', alignItems: 'baseline', borderTop: '1px solid #e3d3ac', paddingTop: '14px' }}>
                <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="بهسازی" en="Treatment" /></dt>
                <dd style={{ margin: '0', fontWeight: 500 }}>{treat}</dd>
                <dt style={{ color: '#6b5a3a', fontSize: '13px' }}><T fa="خاستگاه" en="Origin" /></dt>
                <dd style={{ margin: '0', fontWeight: 500 }}>{origin}</dd>
              </dl>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '16px', marginTop: 'auto' }}>
                <span style={{ fontSize: '13px', color: '#6b5a3a', maxWidth: '20em' }}>
                  <T fa="با اسکن این کد، صفحهٔ آنلاین همین سنگ باز می‌شود. (کد نمونه)" en="Scanning opens this stone’s page online. (Sample code)" />
                </span>
                <img src={publicPath('/images/qr-passport.svg')} width={96} height={96} alt="کد QR نمونه / Sample QR code" style={{ display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
