export const NAV = [
  { href: '/collection', fa: 'مجموعهٔ سنگ‌ها', en: 'Collection', also: '/passport' },
  { href: '/encyclopedia', fa: 'دانشنامه', en: 'Encyclopedia', also: '/gem' },
  { href: '/network', fa: 'شبکهٔ تجارت', en: 'Trade network' },
  { href: '/rapaport', fa: 'جدول راپاپورت', en: 'Rapaport list' },
  { href: '/journey', fa: 'مسیر یک سنگ', en: 'A stone’s journey' },
  { href: '/blog', fa: 'وبلاگ', en: 'Blog' },
];

export function isCurrent(href: string, pathname: string) {
  const item = NAV.find((x) => x.href === href);
  return [href, item?.also].some((base) => base && (pathname === base || pathname.startsWith(`${base}/`)));
}
