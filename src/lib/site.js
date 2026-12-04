/* Build-time globals injected by Vite (see vite.config.js). */
export const SITE_URL = typeof __SITE_URL__ === 'undefined' ? '' : __SITE_URL__;
export const FORCE_NOINDEX =
  typeof __NOINDEX__ === 'undefined' ? true : __NOINDEX__;

export function canonicalFor(pathname) {
  if (!SITE_URL) return '';
  const cleanPath =
    pathname === '/' ? '/' : `/${String(pathname).replace(/^\/+|\/+$/g, '')}`;
  return `${SITE_URL}${cleanPath}`;
}

export function absoluteAssetUrl(assetPath) {
  if (!SITE_URL || !assetPath) return '';
  return `${SITE_URL}${assetPath.startsWith('/') ? '' : '/'}${assetPath}`;
}
