'use client';
import { publicPath } from '@/lib/publicPath';

import { T } from '@/components/ui/T';
import { useSite } from '@/components/SiteProvider';
import { useRapaport } from '@/lib/useRapaport';

export function RapaportTable() {
  const { wa, price, week } = useSite();
  const rp = useRapaport();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'stretch' }}>
      <div style={{ flex: '999 1 680px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 24px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }} dir="ltr">
            {rp.sizes.map((s, idx) => (
              <button key={idx} type="button" className="ch" aria-pressed={s.on} onClick={s.pick}>{s.name}</button>
            ))}
          </div>
          <span style={{ color: 'var(--m1)' }}>{week}</span>
        </div>
        <div className="cd" style={{ padding: '12px', overflowX: 'auto' }}>
          <table className="t rp" dir="ltr" style={{ minWidth: '720px' }}>
            <thead>
              <tr>
                <th scope="col" style={{ width: '12%' }}><br /></th>
                <th scope="col" style={{ width: '11%' }}>IF</th>
                <th scope="col" style={{ width: '11%' }}>VVS1</th>
                <th scope="col" style={{ width: '11%' }}>VVS2</th>
                <th scope="col" style={{ width: '11%' }}>VS1</th>
                <th scope="col" style={{ width: '11%' }}>VS2</th>
                <th scope="col" style={{ width: '11%' }}>SI1</th>
                <th scope="col" style={{ width: '11%' }}>SI2</th>
                <th scope="col" style={{ width: '11%' }}>I1</th>
              </tr>
            </thead>
            <tbody>
              {rp.rows.map((r, idx) => (
                <tr key={idx}>
                  <th scope="row">{r.c}</th>
                  {r.cells.map((cell) => (
                    <td key={cell.clarity}>
                      <button type="button" aria-pressed={cell.on} onClick={cell.pick}>{cell.value}</button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ margin: '0', fontSize: '14px', color: 'var(--m1)' }}>
          <T fa="هر عدد: صد دلار برای هر قیراط (داده نمایشی). سطر رنگ است و ستون پاکی. روی یک خانه بزنید تا محاسبه شود." en="Each figure: hundreds of US dollars per carat (demo data). Rows are colour, columns are clarity. Pick a cell to calculate." />
        </p>
      </div>
      <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <div className="dk ds" style={{ borderRadius: '28px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {rp.idle && (
            <>
            <h3 className="h" style={{ fontSize: '26px' }}><T fa="دانلود جدول هفتگی" en="Download the weekly list" /></h3>
            <span>
              <T fa={'نسخهٔ '} en={'Issue of '} />
              {week}
            </span>
            </>
          )}
          {rp.locked && (
            <>
            <p style={{ margin: '0', color: 'var(--m1)' }}>
              <T fa={'هزینه: '} en={'Price: '} />
              <span dir="ltr">{price}</span>
            </p>
            <button type="button" className="b" onClick={rp.openM}><T fa="پرداخت و دریافت فایل" en="Pay and get the file" /></button>
            </>
          )}
          {rp.modal && (
            <>
            <h3 className="h" style={{ fontSize: '24px' }}><T fa="پرداخت از طریق واتساپ" en="Pay through WhatsApp" /></h3>
            <p style={{ margin: '0', fontSize: '15px' }}>
              <T fa="کد را اسکن کنید تا گفت‌وگو با GID باز شود. پس از تأیید پرداخت، فایل همین هفته برایتان باز می‌شود." en="Scan the code to open a chat with GID. Once payment is confirmed, this week’s file unlocks." />
            </p>
            <div style={{ alignSelf: 'center', padding: '10px', background: '#fffaf0', borderRadius: '20px' }}>
              <img src={publicPath('/images/qr-whatsapp.svg')} width={180} height={180} alt="کد QR نمونه / Sample QR code" style={{ display: 'block' }} />
            </div>
            <p style={{ margin: '0', fontSize: '15px', textAlign: 'center' }}>
              <span dir="ltr">{wa}</span>
              <br />
              <T fa={'هزینه: '} en={'Price: '} />
              <span dir="ltr">{price}</span>
            </p>
            <button type="button" className="b" onClick={rp.pay}><T fa="شبیه‌سازی تأیید پرداخت" en="Simulate confirmed payment" /></button>
            <button type="button" className="b b2" onClick={rp.closeM}><T fa="بستن" en="Close" /></button>
            <span style={{ fontSize: '13px', color: 'var(--m1)' }}>
              <T fa="این کد QR نمونه است و به شمارهٔ واقعی وصل نیست." en="This QR code is a sample and is not linked to a real number." />
            </span>
            </>
          )}
          {rp.unlocked && (
            <>
            <p role="status" style={{ margin: '0', color: 'var(--m1)' }}>
              <T fa="دسترسی این هفته باز شد." en="This week’s file is unlocked." />
            </p>
            <button type="button" className="b" onClick={rp.dl}><T fa="دانلود فایل نمونه (CSV)" en="Download sample file (CSV)" /></button>
            <button type="button" className="b b2" onClick={rp.relock}><T fa="قفل کردن دوباره" en="Lock again" /></button>
            <span role="status" style={{ fontSize: '14px' }}>{rp.dlMsg}</span>
            </>
          )}
        </div>
        <div className="cd" style={{ flex: 1, padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 className="h" style={{ fontSize: '26px' }}><T fa="محاسبهٔ قیمت" en="Price calculator" /></h3>
          <span className="lt" dir="ltr" style={{ fontSize: '23px', lineHeight: 1.2, color: 'var(--gt)', alignSelf: 'flex-start' }}>{rp.cell}</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <label className="lb">
              <T fa="وزن (قیراط)" en="Weight (ct)" />
              <input className="in" type="number" step="0.01" min="0" dir="ltr" value={rp.ct} onChange={rp.setCt} />
            </label>
            <label className="lb">
              <T fa="تخفیف (٪)" en="Discount (%)" />
              <input className="in" type="number" step="1" dir="ltr" value={rp.off} onChange={rp.setOff} />
            </label>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid var(--ln)', paddingTop: '14px', marginTop: 'auto' }}>
            <span><T fa="جمع نمایشی" en="Demo total" /></span>
            <span dir="ltr" className="lt" style={{ fontSize: '34px', lineHeight: 1.2, color: 'var(--at)' }} role="status">{rp.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
