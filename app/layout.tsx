import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteProvider } from '@/components/SiteProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: { default: 'GID — هر سنگ، شناسنامه‌ای دارد', template: '%s — GID' },
  description: 'گوهرشناسی، واردات و صادرات سنگ‌های قیمتی، زینتی و جواهر',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Applies the saved language and colours before the first paint, so the page does not flash.
const PRESET = `try{var d=document.documentElement,g=function(k){return localStorage.getItem(k)};if(g('gid-lang')==='en'){d.lang='en';d.dir='ltr'}if(g('gid-theme')==='r')d.dataset.t='r';if(g('gid-mode')==='d')d.dataset.m='d'}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" data-t="g" data-m="l" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/fonts/vazirmatn.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: PRESET }} />
      </head>
      <body>
        <SiteProvider>
          <SmoothScroll />
          <div className="g">{children}</div>
        </SiteProvider>
      </body>
    </html>
  );
}
