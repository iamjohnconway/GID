import gems from '@/data/gems.json';
import places from '@/data/places.json';
import posts from '@/data/posts.json';
import scenes from '@/data/scenes.json';
import settings from '@/data/settings.json';
import stones from '@/data/stones.json';
import type { SiteData } from './types';

/** Content shipped with the site. Replace this with an API or database call when the backend is ready. */
export const defaultData: SiteData = { gems, stones, places, scenes, posts, quotes: [], settings };

/** Glow colour (RGB) behind each stone. */
const GLOW: Record<string, string> = {
  emerald: '31,157,107', ruby: '214,38,64', sapphire: '43,80,216', spinel: '228,58,98', tanzanite: '106,79,214',
  turquoise: '45,180,196', diamond: '150,170,190', agate: '224,104,58', jade: '96,176,130',
};
export const glow = (gemId: string, alpha: number) => `rgba(${GLOW[gemId] ?? '150,160,155'},${alpha})`;
