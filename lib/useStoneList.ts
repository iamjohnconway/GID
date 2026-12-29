import { useSite } from '@/components/SiteProvider';
import { glow } from './data';

/** Cards of the collection: only the stones marked as shown. */
export function useStoneList() {
  const { data, L, N, t, gem } = useSite();
  return data.stones.filter((s) => s.show !== false).map((s, i) => ({
    code: s.code,
    href: `/passport/${s.code}`,
    name: L(s, 'variety'),
    img: gem(s.gem).img,
    halo: glow(s.gem, 0.2),
    floor: glow(s.gem, 0.42),
    dl: `${-i * 0.7}s`,
    weight: N(s.weight) + t(' قیراط', ' ct'),
    sub: t('تراش ', 'Cut: ') + L(s, 'cut') + t('، ', ', ') + L(s, 'color'),
  }));
}
