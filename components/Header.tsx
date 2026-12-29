'use client';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { Diamond } from '@/components/ui/Diamond';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/SiteProvider';
import { NAV, isCurrent } from '@/lib/nav';

export function Header() {
  const pathname = usePathname();
  const { mode, toggleTheme, toggleMode, toggleLang } = useSite();

  return (
    <header className="hd">
      <div className="hb">
        <Link href="/" aria-label="GID" style={{ display: 'flex', alignItems: 'center', gap: '11px', minHeight: '44px' }}>
          <Diamond size={36} />
          <span style={{ font: '700 30px/1 Cormorant, serif', letterSpacing: '5px', color: 'var(--at)' }}>GID</span>
        </Link>
        <div aria-hidden="true" style={{ flex: '1 1 90px', minWidth: '0', height: '44px', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
          <div className="dv" style={{ position: 'relative', width: '64px', height: '40px', display: 'grid', placeItems: 'center', color: 'var(--at)' }}>
            <span className="dt" style={{ display: 'grid' }}><Diamond size={28} /></span>
            <svg className="ds1" viewBox="0 0 24 24" width="13" height="13" style={{ position: 'absolute', right: '6px', top: '0' }}>
              <path d="M12 0C12.800 8 16 11.200 24 12 16 12.800 12.800 16 12 24 11.200 16 8 12.800 0 12 8 11.200 11.200 8 12 0Z" fill="#d2a548" />
            </svg>
            <svg className="ds2" viewBox="0 0 24 24" width="9" height="9" style={{ position: 'absolute', left: '7px', bottom: '3px' }}>
              <path d="M12 0C12.800 8 16 11.200 24 12 16 12.800 12.800 16 12 24 11.200 16 8 12.800 0 12 8 11.200 11.200 8 12 0Z" fill="#d2a548" />
            </svg>
          </div>
        </div>
        <nav aria-label="منوی اصلی / Main" style={{ display: 'flex', flexWrap: 'wrap', fontSize: '15px' }}>
          {NAV.map((item) => (
            <Link key={item.href} className="nv" href={item.href} aria-current={isCurrent(item.href, pathname) ? 'page' : undefined}>
              <T fa={item.fa} en={item.en} />
            </Link>
          ))}
        </nav>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button type="button" className="ch sw" onClick={toggleTheme} aria-label="تعویض رنگ سبز و قرمز / Swap green and red">
            <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
              <path d="M5 1H11V19L1 7Z" style={{ fill: 'var(--sw1)' }} />
              <path d="M11 1H17L21 7L11 19Z" style={{ fill: 'var(--sw2)' }} />
              <path d="M5 1H17L21 7L11 19L1 7ZM1 7H21M11 1V19" fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
            </svg>
            <T fa="تعویض رنگ" en="Swap colours" />
          </button>
          <button type="button" className="ch" onClick={toggleMode} aria-pressed={mode === 'd'} aria-label="حالت تاریک / Dark theme" style={{ width: '44px', padding: '0' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a6.800 6.800 0 0 0 10.500 10.500z" />
            </svg>
          </button>
          <button type="button" className="ch" onClick={toggleLang} aria-label="تغییر زبان / Change language">
            <T fa="English" en="فارسی" />
          </button>
        </div>
      </div>
    </header>
  );
}
