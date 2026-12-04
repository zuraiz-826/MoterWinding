/**
 * Build-time site configuration.
 *
 * The production domain has not been purchased yet, so nothing is hardcoded.
 * Set PUBLIC_SITE_URL (for example in Vercel: https://your-domain.com) when a
 * domain is live. Vercel's VERCEL_PROJECT_PRODUCTION_URL is used as a fallback
 * for production deployments so previews never claim to be the live site.
 */

const normalizeUrl = (value) => {
  if (!value) return '';
  const raw = String(value).trim();
  if (!raw) return '';
  try {
    const url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    return `${url.protocol}//${url.host}`;
  } catch {
    return '';
  }
};

export function getSiteConfig(env = process.env) {
  const explicitSiteUrl = normalizeUrl(
    env.PUBLIC_SITE_URL || env.VITE_PUBLIC_SITE_URL || '',
  );
  const vercelProductionUrl =
    env.VERCEL_ENV === 'production'
      ? normalizeUrl(env.VERCEL_PROJECT_PRODUCTION_URL || '')
      : '';
  const candidateSiteUrl = explicitSiteUrl || vercelProductionUrl;
  const isPreview =
    env.VERCEL_ENV === 'preview' || env.VERCEL_ENV === 'development';
  const isVercelProduction = env.VERCEL_ENV === 'production';
  // A configured URL also marks a local/production build as live. A Vercel
  // production deployment stays indexable even if its URL variable is absent.
  const isProduction =
    !isPreview && (isVercelProduction || Boolean(candidateSiteUrl));

  return {
    siteUrl: isProduction ? candidateSiteUrl : '',
    isProduction,
    // Preview deployments and local builds without a configured domain must
    // not be indexed.
    noindex: !isProduction,
  };
}
