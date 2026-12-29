export type Gem = {
  id: string; fa: string; en: string; sciFa: string; sciEn: string; fam: string; chem: string;
  sysFa: string; sysEn: string; mohs: string; m: number; sg: string; ri: string;
  colFa: string; colEn: string; orFa: string; orEn: string; useFa: string; useEn: string;
  noteFa: string; noteEn: string; img: string; raw: string;
};

export type Stone = {
  code: string; gem: string; speciesFa: string; speciesEn: string; varietyFa: string; varietyEn: string;
  weight: string; cutFa: string; cutEn: string; colorFa: string; colorEn: string;
  treatFa: string; treatEn: string; originFa: string; originEn: string; report: string; lab: string; show?: boolean;
};

export type Place = {
  id: string; role: string; coFa: string; coEn: string; ciFa: string; ciEn: string; gem: string; on?: boolean;
};

export type Scene = { tFa: string; tEn: string; xFa: string; xEn: string; on?: boolean };

/** Body text: blank lines split paragraphs, a line starting with "## " is a heading. */
export type Post = {
  id: string; gem: string; cat: string; tFa: string; tEn: string; sFa: string; sEn: string; bFa: string; bEn: string; on?: boolean;
};

export type Settings = {
  heroFa: string; heroEn: string; wa: string; addrFa: string; addrEn: string; price: string; weekFa: string; weekEn: string; file: string;
};

export type Quote = {
  name: string; contact: string; country: string; qty: string; msg: string; code: string; at: string; done: boolean;
};

export type SiteData = {
  gems: Gem[]; stones: Stone[]; places: Place[]; scenes: Scene[]; posts: Post[]; quotes: Quote[]; settings: Settings;
};
