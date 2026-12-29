'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultData, normalizeSiteData } from '@/lib/data';
import { recall, remember } from '@/lib/storage';
import type { Gem, Quote, SiteData } from '@/lib/types';

type Lang = 'fa' | 'en';
type Accent = 'g' | 'r'; // green or red
type Mode = 'l' | 'd'; // light or dark

type Site = {
  data: SiteData;
  lang: Lang;
  en: boolean;
  theme: Accent;
  mode: Mode;
  hero: string;
  wa: string;
  addr: string;
  price: string;
  week: string;
  /** Picks the text of the current language. */
  t: (fa: string, en: string) => string;
  /** Reads a bilingual field: L(stone, 'cut') returns cutFa or cutEn. */
  L: (row: object, field: string) => string;
  /** Digits of the current language. */
  N: (value: string | number) => string;
  gem: (id: string) => Gem;
  toggleLang: () => void;
  toggleTheme: () => void;
  toggleMode: () => void;
  save: <K extends keyof SiteData>(key: K, value: SiteData[K]) => boolean;
  submitQuote: (quote: Omit<Quote, 'at' | 'done'>) => boolean;
};

const DATA_KEY = 'gid-data';
const SiteContext = createContext<Site | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error('useSite must be used inside SiteProvider');
  return site;
}

function readSaved(): Partial<SiteData> {
  try {
    return JSON.parse(recall(DATA_KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

function toPersian(value: string | number) {
  const text = String(value);
  // Ranges such as 7.5–8 keep their left-to-right order inside Persian text.
  const isolated = text.includes('–') ? `\u2066${text}\u2069` : text;
  return isolated.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]).replace(/\./g, '٫');
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fa');
  const [theme, setTheme] = useState<Accent>('g');
  const [mode, setMode] = useState<Mode>('l');
  const [data, setData] = useState<SiteData>(() => normalizeSiteData(defaultData));

  // The server renders the defaults; the visitor's own choices load after that.
  useEffect(() => {
    if (recall('gid-lang') === 'en') setLang('en');
    if (recall('gid-theme') === 'r') setTheme('r');
    if (recall('gid-mode') === 'd') setMode('d');
    const saved = readSaved();
    setData(normalizeSiteData({ ...defaultData, ...saved, settings: { ...defaultData.settings, ...saved.settings } }));
  }, []);

  const site = useMemo<Site>(() => {
    const en = lang === 'en';
    const L: Site['L'] = (row, field) => (row as Record<string, string>)[field + (en ? 'En' : 'Fa')] ?? '';
    const root = () => document.documentElement;
    const save: Site['save'] = (key, value) => {
      setData((d) => normalizeSiteData({ ...d, [key]: value }));
      return remember(DATA_KEY, JSON.stringify({ ...readSaved(), [key]: value }));
    };
    return {
      data,
      lang,
      en,
      theme,
      mode,
      L,
      N: (value) => (en ? String(value) : toPersian(value)),
      t: (fa, english) => (en ? english : fa),
      gem: (id) => data.gems.find((g) => g.id === id) ?? data.gems[0],
      hero: L(data.settings, 'hero'),
      addr: L(data.settings, 'addr'),
      week: L(data.settings, 'week'),
      wa: data.settings.wa,
      price: data.settings.price,
      toggleLang: () => {
        const next = en ? 'fa' : 'en';
        setLang(next);
        remember('gid-lang', next);
        root().lang = next;
        root().dir = next === 'en' ? 'ltr' : 'rtl';
      },
      toggleTheme: () => {
        const next = theme === 'r' ? 'g' : 'r';
        setTheme(next);
        remember('gid-theme', next);
        root().dataset.t = next;
      },
      toggleMode: () => {
        const next = mode === 'd' ? 'l' : 'd';
        setMode(next);
        remember('gid-mode', next);
        root().dataset.m = next;
      },
      save,
      // DEMO: stays in this browser. Send it to your API here so the request reaches GID.
      submitQuote: (quote) => save('quotes', [{ ...quote, at: new Date().toISOString().slice(0, 10), done: false }, ...data.quotes]),
    };
  }, [data, lang, theme, mode]);

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}
