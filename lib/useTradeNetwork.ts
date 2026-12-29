import { useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import type { Place } from './types';

/** Pin positions on the map, in percent. */
const PINS: Record<string, [number, number]> = {
  botswana: [30.32, 84.66],
  zambia: [31.77, 73.0],
  mozambique: [37.75, 73.09],
  tanzania: [36.55, 63.49],
  madagascar: [41.3, 82.83],
  neyshabur: [48.71, 23.14],
  hotan: [59.61, 22.24],
  guangzhou: [78.02, 36.47],
  shanghai: [81.75, 28.24],
  beijing: [78.13, 19.41],
};
/** These places are labelled by city; the others by country. */
const BY_CITY = ['neyshabur', 'hotan', 'guangzhou', 'shanghai', 'beijing'];
const FILTERS = [
  { id: 'all', fa: 'همه', en: 'All' },
  { id: 'supply', fa: 'تأمین‌کنندگان', en: 'Suppliers' },
  { id: 'market', fa: 'بازارهای هدف', en: 'Target markets' },
];

export function useTradeNetwork() {
  const { data, en, t, L, N, gem } = useSite();
  const [chosen, setChosen] = useState('zambia');
  const [filter, setFilter] = useState('all');
  const [moves, setMoves] = useState(0);

  const visible = (p: Place) => p.on !== false && (filter === 'all' || p.role === filter);
  const slides = data.places.filter(visible);
  const place = slides.find((p) => p.id === chosen) ?? slides[0] ?? data.places[0];
  const i = Math.max(0, slides.indexOf(place));
  const g = gem(place.gem);
  const gemName = en ? g.en : g.fa;
  const supply = place.role === 'supply';
  const picture = (p: Place) => (p.role === 'supply' ? gem(p.gem).raw : gem(p.gem).img);
  const label = (p: Place) => L(p, BY_CITY.includes(p.id) ? 'ci' : 'co');
  const go = (id: string) => {
    setChosen(id);
    setMoves(moves + 1);
  };
  const move = (by: number) => {
    if (slides.length) go(slides[(i + by + slides.length) % slides.length].id);
  };

  // Width and opacity of each route line.
  const w: Record<string, string> = {};
  const o: Record<string, string> = {};
  data.places.forEach((p) => {
    w[p.id] = p.id === place.id ? '5' : '2.4';
    o[p.id] = !visible(p) ? '0' : p.id === place.id ? '1' : '.55';
  });

  return {
    w,
    o,
    role: supply ? t('تأمین‌کننده', 'Supplier') : t('بازار هدف', 'Target market'),
    country: L(place, 'co'),
    city: L(place, 'ci'),
    route: supply ? L(place, 'ci') + t(' به تهران', ' to Tehran') : t('تهران به ', 'Tehran to ') + L(place, 'ci'),
    img: picture(place),
    gemName,
    more: t('آشنایی با ', 'About ') + gemName,
    href: `/gem/${g.id}`,
    an: moves === 0 ? '' : moves % 2 ? 'sa' : 'sb',
    count: N(i + 1) + t(' از ', ' of ') + N(slides.length),
    next: () => move(1),
    prev: () => move(-1),
    slides: slides.map((p) => ({
      gem: en ? gem(p.gem).en : gem(p.gem).fa, place: label(p), img: picture(p), on: p.id === place.id, pick: () => go(p.id),
    })),
    tabs: FILTERS.map((f) => ({ name: t(f.fa, f.en), on: filter === f.id, pick: () => setFilter(f.id) })),
    pins: slides.filter((p) => PINS[p.id]).map((p) => {
      const above = p.id === 'zambia'; // its label would cover the next pin
      return {
        x: `${PINS[p.id][0]}%`,
        y: `${PINS[p.id][1]}%`,
        name: label(p),
        c: p.role === 'supply' ? 'var(--r1)' : 'var(--r2)',
        r: p.id === place.id ? '4px' : '0px',
        ty: above ? 'calc(-100% + 22px)' : '-22px',
        pd: above ? '0 6px 13px' : '13px 6px 0',
        fd: above ? ('column-reverse' as const) : ('column' as const),
        on: p.id === place.id,
        pick: () => go(p.id),
      };
    }),
  };
}
