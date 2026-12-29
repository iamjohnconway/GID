import gems from '@/data/gems.json';
import places from '@/data/places.json';
import posts from '@/data/posts.json';
import scenes from '@/data/scenes.json';
import settings from '@/data/settings.json';
import stones from '@/data/stones.json';
import type { SiteData } from './types';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Resolve public asset paths for GitHub Pages, local development and Docker.
 * Idempotent: an already-prefixed path will not be prefixed again.
 */
function assetPath(path: string): string {
  if (!path) return path;

  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (!BASE_PATH) return normalized;

  if (
    normalized === BASE_PATH ||
    normalized.startsWith(`${BASE_PATH}/`)
  ) {
    return normalized;
  }

  return `${BASE_PATH}${normalized}`;
}

/**
 * Normalize gem image paths in the complete site data.
 */
export function normalizeSiteData(data: SiteData): SiteData {
  return {
    ...data,
    gems: data.gems.map((gem) => ({
      ...gem,
      img: assetPath(gem.img),
      raw: assetPath(gem.raw),
    })),
  };
}

/** Content shipped with the site. Replace this with an API or database call when the backend is ready. */
export const defaultData: SiteData = normalizeSiteData({
  gems,
  stones,
  places,
  scenes,
  posts,
  quotes: [],
  settings,
});

/** Glow colour (RGB) behind each stone. */
const GLOW: Record<string, string> = {
  emerald: '31,157,107',
  ruby: '214,38,64',
  sapphire: '43,80,216',
  spinel: '228,58,98',
  tanzanite: '106,79,214',
  turquoise: '45,180,196',
  diamond: '150,170,190',
  agate: '224,104,58',
  jade: '96,176,130',
};

export const glow = (gemId: string, alpha: number) =>
  `rgba(${GLOW[gemId] ?? '150,160,155'},${alpha})`;
