'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { useEffect, useState, type ChangeEvent } from 'react';
import { useSite } from '@/components/SiteProvider';
import { CATEGORIES } from '@/lib/usePosts';
import type { SiteData } from '@/lib/types';

// Every tab edits plain records, so the form works on a generic row.
type Row = Record<string, any>;
type ListTab = 'stones' | 'gems' | 'scenes' | 'places' | 'posts';
type Tab = ListTab | 'rap' | 'quotes' | 'settings';
type Kind = 'text' | 'ltr' | 'area' | 'areaLtr' | 'body' | 'bodyLtr' | 'gem' | 'role' | 'cat' | 'file';
type Field = [key: string, fa: string, en: string, kind?: Kind];

const LIST_TABS: ListTab[] = ['stones', 'gems', 'scenes', 'places', 'posts'];

const FIELDS: Partial<Record<Tab, Field[]>> = {
  stones: [
    ['code', 'کد', 'Code', 'ltr'],
    ['gem', 'تصویر', 'Image', 'gem'],
    ['speciesFa', 'گونه', 'Species (fa)'],
    ['speciesEn', 'گونه (انگلیسی)', 'Species', 'ltr'],
    ['varietyFa', 'نوع', 'Variety (fa)'],
    ['varietyEn', 'نوع (انگلیسی)', 'Variety', 'ltr'],
    ['weight', 'وزن (قیراط)', 'Weight (ct)', 'ltr'],
    ['cutFa', 'تراش', 'Cut (fa)'],
    ['cutEn', 'تراش (انگلیسی)', 'Cut', 'ltr'],
    ['colorFa', 'رنگ', 'Color (fa)'],
    ['colorEn', 'رنگ (انگلیسی)', 'Color', 'ltr'],
    ['treatFa', 'بهسازی', 'Treatment (fa)'],
    ['treatEn', 'بهسازی (انگلیسی)', 'Treatment', 'ltr'],
    ['originFa', 'خاستگاه', 'Origin (fa)'],
    ['originEn', 'خاستگاه (انگلیسی)', 'Origin', 'ltr'],
    ['report', 'شمارهٔ گزارش آزمایشگاه', 'Laboratory report number', 'ltr'],
    ['lab', 'آزمایشگاه صادرکننده', 'Issuing laboratory', 'ltr'],
  ],
  gems: [
    ['fa', 'نام تجاری', 'Trade name (fa)'],
    ['en', 'نام تجاری (انگلیسی)', 'Trade name', 'ltr'],
    ['sciFa', 'نام علمی', 'Scientific name (fa)'],
    ['sciEn', 'نام علمی (انگلیسی)', 'Scientific name', 'ltr'],
    ['chem', 'ترکیب شیمیایی', 'Formula', 'ltr'],
    ['sysFa', 'ساختار بلوری', 'Crystal system (fa)'],
    ['mohs', 'سختی موس', 'Mohs hardness', 'ltr'],
    ['sg', 'وزن مخصوص', 'Specific gravity', 'ltr'],
    ['colFa', 'رنگ', 'Colour (fa)', 'area'],
    ['colEn', 'رنگ (انگلیسی)', 'Colour', 'areaLtr'],
    ['orFa', 'خاستگاه‌ها، با ویرگول', 'Origins (fa), comma separated', 'area'],
    ['orEn', 'خاستگاه‌ها (انگلیسی)', 'Origins', 'areaLtr'],
    ['useFa', 'کاربرد در جواهرسازی', 'Use in jewellery (fa)', 'area'],
    ['useEn', 'کاربرد (انگلیسی)', 'Use in jewellery', 'areaLtr'],
  ],
  scenes: [
    ['tFa', 'عنوان پرده', 'Scene title (fa)'],
    ['tEn', 'عنوان (انگلیسی)', 'Scene title', 'ltr'],
    ['xFa', 'متن روایت', 'Narration (fa)', 'area'],
    ['xEn', 'متن روایت (انگلیسی)', 'Narration', 'areaLtr'],
  ],
  posts: [
    ['tFa', 'عنوان', 'Title (fa)'],
    ['tEn', 'عنوان (انگلیسی)', 'Title', 'ltr'],
    ['cat', 'دسته', 'Category', 'cat'],
    ['gem', 'تصویر', 'Image', 'gem'],
    ['sFa', 'خلاصه', 'Summary (fa)', 'area'],
    ['sEn', 'خلاصه (انگلیسی)', 'Summary', 'areaLtr'],
    ['bFa', 'متن؛ ## اول خط یعنی تیتر', 'Body (fa); start a line with ## for a heading', 'body'],
    ['bEn', 'متن (انگلیسی)', 'Body', 'bodyLtr'],
  ],
  places: [
    ['coFa', 'کشور', 'Country (fa)'],
    ['coEn', 'کشور (انگلیسی)', 'Country', 'ltr'],
    ['ciFa', 'شهر یا معدن', 'City or mine (fa)'],
    ['ciEn', 'شهر یا معدن (انگلیسی)', 'City or mine', 'ltr'],
    ['role', 'نقش', 'Role', 'role'],
    ['gem', 'سنگ', 'Stone', 'gem'],
  ],
  rap: [
    ['weekFa', 'هفتهٔ انتشار', 'Issue week (fa)'],
    ['weekEn', 'هفتهٔ انتشار (انگلیسی)', 'Issue week', 'ltr'],
    ['price', 'هزینهٔ دانلود', 'Download price', 'ltr'],
    ['wa', 'شمارهٔ واتساپ برای پرداخت', 'WhatsApp number for payment', 'ltr'],
    ['file', 'فایل جدول این هفته', 'This week’s file', 'file'],
  ],
  settings: [
    ['heroFa', 'شعار صفحهٔ اصلی', 'Home headline (fa)', 'area'],
    ['heroEn', 'شعار (انگلیسی)', 'Home headline', 'areaLtr'],
    ['wa', 'شمارهٔ واتساپ', 'WhatsApp number', 'ltr'],
    ['addrFa', 'نشانی دفتر', 'Office address (fa)'],
    ['addrEn', 'نشانی (انگلیسی)', 'Office address', 'ltr'],
  ],
};

const TABS: { id: Tab; fa: string; en: string; hintFa: string; hintEn: string }[] = [
  { id: 'stones', fa: 'سنگ‌ها و شناسنامه‌ها', en: 'Stones & passports', hintFa: 'مشخصاتی که در شناسنامهٔ دیجیتال هر سنگ دیده می‌شود.', hintEn: 'What appears on each digital passport.' },
  { id: 'gems', fa: 'دانشنامه', en: 'Encyclopedia', hintFa: 'متن و مشخصات صفحهٔ هر سنگ.', hintEn: 'Text and data for each stone’s page.' },
  { id: 'scenes', fa: 'مسیر یک سنگ', en: 'A stone’s journey', hintFa: 'عنوان و روایت پنج پرده.', hintEn: 'Titles and narration for the five scenes.' },
  { id: 'places', fa: 'شبکهٔ تجارت', en: 'Trade network', hintFa: 'تأمین‌کنندگان، بازارها و مسیرهای روی نقشه.', hintEn: 'Suppliers, markets and routes on the map.' },
  { id: 'posts', fa: 'وبلاگ', en: 'Blog', hintFa: 'نوشته‌های وبلاگ و صفحهٔ اصلی.', hintEn: 'Posts on the blog and the home page.' },
  { id: 'rap', fa: 'جدول راپاپورت', en: 'Rapaport list', hintFa: 'فایل هفتگی، هزینه و راه پرداخت.', hintEn: 'Weekly file, price and payment contact.' },
  { id: 'quotes', fa: 'استعلام‌های قیمت', en: 'Quotation requests', hintFa: 'درخواست‌هایی که از صفحهٔ شناسنامه رسیده‌اند.', hintEn: 'Requests sent from passport pages.' },
  { id: 'settings', fa: 'تنظیمات سایت', en: 'Site settings', hintFa: 'شعار و راه‌های تماس.', hintEn: 'Headline and contact details.' },
];

export function AdminPage() {
  const { data: saved, en, theme, mode, t, L, N, save: persist, toggleTheme, toggleMode, toggleLang } = useSite();
  const [data, setData] = useState<SiteData>(saved);
  const [tab, setTab] = useState<Tab>('stones');
  const [ix, setIx] = useState(0);
  const [msg, setMsg] = useState('');
  const [sure, setSure] = useState(false);

  // The provider loads saved changes after the first render.
  useEffect(() => setData(saved), [saved]);

  const isList = (LIST_TABS as string[]).includes(tab);
  const key = (isList ? tab : 'settings') as ListTab | 'settings';
  const rows: Row[] = isList ? (data[tab as ListTab] as Row[]) : [];
  const at = Math.min(ix, Math.max(rows.length - 1, 0));
  const current: Row = isList ? (rows[at] ?? {}) : data.settings;
  const showKey = tab === 'stones' ? 'show' : 'on';
  const gemImage = (id: string) => (data.gems.find((g) => g.id === id) ?? data.gems[0]).img;

  const setRows = (next: Row[]) => setData({ ...data, [tab]: next } as SiteData);
  const update = (field: string, value: unknown) => {
    const row: Row = { ...current, [field]: value };
    if (field === 'mohs') {
      const parts = String(value).split(/[–-]/).map(parseFloat).filter((x) => !Number.isNaN(x));
      if (parts.length) row.m = parts.reduce((a, b) => a + b, 0) / parts.length;
    }
    if (isList) setRows(rows.map((x, i) => (i === at ? row : x)));
    else setData({ ...data, settings: row as SiteData['settings'] });
    setSure(false);
    setMsg(t('تغییر ذخیره‌نشده دارید.', 'You have unsaved changes.'));
  };

  const info = TABS.find((x) => x.id === tab) ?? TABS[0];
  const title = en ? info.en : info.fa;
  const hint = en ? info.hintEn : info.hintFa;
  const count = (id: Tab) => (id === 'rap' || id === 'settings' ? '' : N(data[id].length));
  const tabs = TABS.map((x) => ({
    name: en ? x.en : x.fa,
    count: count(x.id),
    on: x.id === tab,
    pick: () => {
      setTab(x.id);
      setIx(0);
      setMsg('');
      setSure(false);
    },
  }));

  const hasList = isList;
  const isQuotes = tab === 'quotes';
  const hasForm = !isQuotes;
  const canSave = !isQuotes;
  const canAdd = tab === 'stones' || tab === 'posts';
  const hasShow = isList && tab !== 'gems';
  const shown = current[showKey] !== false;
  const setShown = (e: ChangeEvent<HTMLInputElement>) => update(showKey, e.target.checked);

  const categoryName = (id: string) => {
    const c = CATEGORIES.find((x) => x.id === id);
    return c ? t(c.fa, c.en) : '';
  };
  const label = (x: Row, i: number): [string, string] => {
    switch (tab) {
      case 'stones': return [L(x, 'variety'), x.code];
      case 'gems': return [en ? x.en : x.fa, L(x, 'sci')];
      case 'scenes': return [L(x, 't'), t('پردهٔ ', 'Scene ') + N(i + 1)];
      case 'places': return [L(x, 'ci'), L(x, 'co')];
      default: return [L(x, 't'), categoryName(x.cat)];
    }
  };
  const items = rows.map((x, i) => {
    const [name, sub] = label(x, i);
    return {
      name,
      sub,
      img: tab === 'scenes' ? '' : gemImage(tab === 'gems' ? x.id : x.gem),
      state: tab !== 'gems' && x[showKey] === false ? t('پنهان', 'Hidden') : '',
      on: i === at,
      bg: i === at ? 'var(--pa)' : 'transparent',
      fg: i === at ? 'var(--ah)' : 'var(--tx)',
      pick: () => {
        setIx(i);
        setSure(false);
      },
    };
  });

  const options: Record<string, { v: string; n: string }[]> = {
    gem: data.gems.map((g) => ({ v: g.id, n: en ? g.en : g.fa })),
    role: [{ v: 'supply', n: t('تأمین‌کننده', 'Supplier') }, { v: 'market', n: t('بازار هدف', 'Target market') }],
    cat: CATEGORIES.map((c) => ({ v: c.id, n: t(c.fa, c.en) })),
  };
  const fields = (FIELDS[tab] ?? []).map(([field, fa, enLabel, kind = 'text']) => {
    const area = ['area', 'areaLtr', 'body', 'bodyLtr'].includes(kind);
    return {
      label: t(fa, enLabel),
      v: String(kind === 'file' ? current.file || t('فایلی انتخاب نشده', 'No file chosen') : (current[field] ?? '')),
      dir: ['ltr', 'areaLtr', 'bodyLtr'].includes(kind) ? 'ltr' : 'auto',
      txt: kind === 'text' || kind === 'ltr',
      area,
      sel: kind in options,
      file: kind === 'file',
      rowsN: kind.startsWith('body') ? 14 : 4,
      opts: options[kind] ?? [],
      span: area ? '1 / -1' : 'auto',
      set: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => update(field, e.target.value),
      setFile: (e: ChangeEvent<HTMLInputElement>) => update('file', e.target.files?.[0]?.name ?? ''),
    };
  });

  const save = () => {
    const ok = persist(key, data[key]);
    setMsg(ok ? t('در همین مرورگر ذخیره شد.', 'Saved in this browser.') : t('امکان ذخیره در این مرورگر نیست.', 'This browser does not allow saving.'));
  };

  const addLabel = tab === 'posts' ? t('افزودن نوشته', 'Add a post') : t('افزودن سنگ', 'Add a stone');
  const add = () => {
    if (tab === 'posts') {
      setRows([...rows, { id: `post-${Date.now()}`, gem: 'emerald', cat: 'know', tFa: 'نوشتهٔ تازه', tEn: 'New post', sFa: '', sEn: '', bFa: '', bEn: '', on: false }]);
      setMsg(t('نوشتهٔ تازه اضافه شد. متن را بنویسید و ذخیره کنید.', 'New post added. Write it and save.'));
    } else {
      const last = Math.max(0, ...rows.map((s) => parseInt(String(s.code ?? '').replace(/\D/g, ''), 10) || 0));
      setRows([...rows, { code: `GID-${String(last + 1).padStart(4, '0')}`, gem: 'emerald', speciesFa: '', speciesEn: '', varietyFa: 'سنگ تازه', varietyEn: 'New stone', weight: '', cutFa: '', cutEn: '', colorFa: '', colorEn: '', treatFa: 'باید تأیید شود', treatEn: 'To be confirmed', originFa: 'باید مستند شود', originEn: 'To be documented', report: '', lab: '', show: false }]);
      setMsg(t('سنگ تازه اضافه شد. مشخصات را پر و ذخیره کنید.', 'New stone added. Fill it in and save.'));
    }
    setIx(rows.length);
    setSure(false);
  };

  const canDel = canAdd && rows.length > 1;
  const delLabel = sure
    ? t('مطمئن هستم، حذف شود', 'Yes, delete it')
    : tab === 'posts' ? t('حذف این نوشته', 'Delete this post') : t('حذف این سنگ', 'Delete this stone');
  const del = () => {
    if (!sure) return setSure(true);
    setRows(rows.filter((_, i) => i !== at));
    setIx(0);
    setSure(false);
    setMsg(t('حذف شد. برای ثبت نهایی، ذخیره کنید.', 'Removed. Save to make it final.'));
  };

  const noQuotes = data.quotes.length === 0;
  const quotes = data.quotes.map((quote, i) => ({
    ...quote,
    more: [quote.country, quote.qty && t('تعداد ', 'Qty ') + N(quote.qty)].filter(Boolean).join('، '),
    on: quote.done,
    label: quote.done ? t('پاسخ داده شد', 'Answered') : t('در انتظار پاسخ', 'Waiting'),
    flip: () => persist('quotes', data.quotes.map((x, k) => (k === i ? { ...x, done: !x.done } : x))),
  }));

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', minHeight: '100vh' }}>
      <aside className="dk da" style={{ flex: '1 1 250px', maxWidth: '100%', padding: '26px 18px', borderInlineEnd: '1px solid var(--ln)', display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <Link href="/" aria-label="GID" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '44px', padding: '0 8px' }}>
          <span style={{ font: '700 34px/1 Cormorant, serif', letterSpacing: '6px', color: '#fff' }}>GID</span>
          <span style={{ color: 'var(--m1)' }}><T fa="پنل مدیر" en="Admin" /></span>
        </Link>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {tabs.map((t, idx) => (
            <button key={idx} type="button" onClick={t.pick} aria-pressed={t.on} className="ch" style={{ textAlign: 'start', minHeight: '50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '15px' }}>
              {t.name}
              <span style={{ fontSize: '14px' }}>{t.count}</span>
            </button>
          ))}
        </nav>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
          <Link className="b b2" href="/"><T fa="دیدن سایت" en="View site" /></Link>
          <button type="button" className="b b2" onClick={toggleTheme} aria-pressed={theme === 'r'}>
            <T fa="تعویض رنگ سبز و قرمز" en="Swap green and red" />
          </button>
          <button type="button" className="b b2" onClick={toggleMode} aria-pressed={mode === 'd'}>
            <T fa="حالت تاریک و روشن" en="Dark or light theme" />
          </button>
          <button type="button" className="b b2" onClick={toggleLang}><T fa="English" en="فارسی" /></button>
        </div>
      </aside>
      <main style={{ flex: '999 1 640px', minWidth: '0', padding: 'clamp(18px,3vw,40px)' }}>
        <div style={{ maxWidth: '1120px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
            <div>
              <h1 className="h" style={{ fontSize: 'clamp(28px,3vw,38px)' }}>{title}</h1>
              <p style={{ margin: '4px 0 0', color: 'var(--m1)' }}>{hint}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {canAdd && (
                <button type="button" className="b b2" onClick={add}>{addLabel}</button>
              )}
              {canSave && (
                <button type="button" className="b" onClick={save}><T fa="ذخیرهٔ تغییرات" en="Save changes" /></button>
              )}
            </div>
          </div>
          <p role="status" style={{ margin: '0', minHeight: '28px', color: 'var(--gt)' }}>{msg}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', alignItems: 'flex-start' }}>
            {hasList && (
              <div className="cd" style={{ flex: '1 1 280px', borderRadius: '28px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {items.map((i, idx) => (
                  <button key={idx} type="button" onClick={i.pick} aria-pressed={i.on} className="li" style={{ background: i.bg, color: i.fg, minHeight: '64px', padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '14px', textAlign: 'start' }}>
                    {i.img && (
                      <img src={i.img} alt="" style={{ width: '46px', height: '46px', objectFit: 'contain' }} />
                    )}
                    <span style={{ flex: 1 }}>
                      <span style={{ display: 'block', fontSize: '16px' }}>{i.name}</span>
                      <span style={{ fontSize: '13px' }}>{i.sub}</span>
                    </span>
                    <span style={{ fontSize: '13px' }}>{i.state}</span>
                  </button>
                ))}
              </div>
            )}
            {hasForm && (
              <div className="cd" style={{ flex: '999 1 440px', borderRadius: '28px', padding: 'clamp(18px,2.4vw,30px)', display: 'flex', flexDirection: 'column', gap: '22px' }}>
                {hasShow && (
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '44px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={shown} onChange={setShown} style={{ width: '22px', height: '22px', accentColor: 'var(--ac)' }} />
                    <T fa="در سایت نمایش داده شود" en="Show on the site" />
                  </label>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px,100%), 1fr))', gap: '16px' }}>
                  {fields.map((f, idx) => (
                    <label key={idx} className="lb" style={{ gridColumn: f.span }}>
                      {f.label}
                      {f.txt && (
                        <input className="in" dir={f.dir} value={f.v} onChange={f.set} />
                      )}
                      {f.area && (
                        <textarea className="in" rows={f.rowsN} dir={f.dir} value={f.v} onChange={f.set}></textarea>
                      )}
                      {f.sel && (
                        <select className="in" value={f.v} onChange={f.set}>
                          {f.opts.map((o, idx) => (
                            <option key={idx} value={o.v}>{o.n}</option>
                          ))}
                        </select>
                      )}
                      {f.file && (
                        <>
                        <input className="in" type="file" accept=".csv,.xlsx,.pdf" onChange={f.setFile} />
                        <span>{f.v}</span>
                        </>
                      )}
                    </label>
                  ))}
                </div>
                {canDel && (
                  <button type="button" className="b b2" style={{ alignSelf: 'flex-start' }} onClick={del}>{delLabel}</button>
                )}
              </div>
            )}
            {isQuotes && (
              <div style={{ flex: '1 1 100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {noQuotes && (
                  <p className="cd" style={{ margin: '0', padding: '40px 24px', borderRadius: '28px', textAlign: 'center' }}>
                    <T fa="هنوز استعلامی نرسیده است. فرم پایین شناسنامهٔ هر سنگ را پر کنید تا اینجا دیده شود." en="No requests yet. Fill in the form on any stone’s passport and it appears here." />
                  </p>
                )}
                {quotes.map((q, idx) => (
                  <div key={idx} className="cd" style={{ borderRadius: '28px', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', gap: '10px 28px', alignItems: 'center' }}>
                    <span dir="ltr" style={{ font: '600 20px/1.2 Cormorant, serif', color: 'var(--gt)' }}>{q.code}</span>
                    <span style={{ flex: '1 1 260px' }}>
                      <strong style={{ fontWeight: 700 }}>{q.name}</strong>
                      <br />
                      <span dir="auto">{q.contact}</span>
                      {' '}{q.more}
                      <br />
                      {q.msg}
                    </span>
                    <button type="button" className="ch" onClick={q.flip} aria-pressed={q.on}>{q.label}</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
