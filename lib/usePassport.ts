import { useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { glow } from './data';

/** The passport slider. With `syncUrl` the address bar follows the chosen stone. */
export function usePassport(initialCode = 'GID-0001', syncUrl = false) {
  const { data, L, N, t, gem } = useSite();
  const [chosen, setChosen] = useState(initialCode);
  const [moves, setMoves] = useState(0);

  const shown = data.stones.filter((s) => s.show !== false);
  const all = shown.length ? shown : data.stones;
  const i = Math.max(0, all.findIndex((s) => s.code === chosen));
  const stone = all[i];

  const go = (code: string) => {
    setChosen(code);
    setMoves(moves + 1);
    if (syncUrl) window.history.replaceState(null, '', `/passport/${code}`);
  };

  return {
    stone,
    code: stone.code,
    href: `/passport/${stone.code}`,
    img: gem(stone.gem).img,
    halo: glow(stone.gem, 0.24),
    species: L(stone, 'species'),
    variety: L(stone, 'variety'),
    weight: N(stone.weight) + t(' قیراط', ' ct'),
    cut: L(stone, 'cut'),
    color: L(stone, 'color'),
    treat: L(stone, 'treat'),
    origin: L(stone, 'origin'),
    // Two identical animations: swapping the class restarts the slide.
    an: moves === 0 ? '' : moves % 2 ? 'sa' : 'sb',
    count: N(i + 1) + t(' از ', ' of ') + N(all.length),
    next: () => go(all[(i + 1) % all.length].code),
    prev: () => go(all[(i - 1 + all.length) % all.length].code),
    strip: all.map((s) => ({ name: L(s, 'variety'), img: gem(s.gem).img, on: s.code === stone.code, pick: () => go(s.code) })),
  };
}
