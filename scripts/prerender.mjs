/**
 * Build the client bundle, build an SSR bundle and prerender every indexable
 * route into page-specific HTML. Also writes robots.txt, sitemap.xml and a
 * static 404.html. No extra prerender dependency is required.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';
import { getSiteConfig } from '../site.config.mjs';
import { business } from '../src/config/business.js';
import {
  INDEXABLE_ROUTES,
  SERVICES,
  NOT_FOUND_META,
} from '../src/config/routes.js';

const rootDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const viteBin = path.join(
  rootDir,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'vite.cmd' : 'vite',
);
const fileEnv = loadEnv(process.env.NODE_ENV || 'production', rootDir, '');
const site = getSiteConfig({ ...fileEnv, ...process.env });

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const run = (args) => {
  execFileSync(viteBin, args, { cwd: rootDir, stdio: 'inherit' });
};

const findAsset = (files, prefix, extension) =>
  files.find(
    (file) => file.startsWith(`${prefix}-`) && file.endsWith(extension),
  );

const buildStructuredData = (ogImagePath, meta) => {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description:
      'Electric motor rewinding, pump repair and generator servicing workshop in Ras Al Khor Industrial Area, Dubai.',
    telephone: business.phone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: 'Dubai',
      addressCountry: business.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    hasMap: business.mapLink,
    areaServed: {
      '@type': 'City',
      name: 'Dubai',
    },
  };

  if (site.siteUrl) {
    localBusiness.url = `${site.siteUrl}/`;
    localBusiness['@id'] = `${site.siteUrl}/#business`;
    if (ogImagePath) {
      localBusiness.image = `${site.siteUrl}${ogImagePath}`;
    }
  }

  const graph = [localBusiness];

  if (site.siteUrl && meta.path !== '/' && !meta.noindex) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${site.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.navLabel,
          item: `${site.siteUrl}${meta.path}`,
        },
      ],
    });
  }

  return graph;
};

const buildHtml = (template, meta, appHtml, ogImagePath, options = {}) => {
  const noindex = options.noindex || site.noindex;
  const canonical =
    site.siteUrl && !options.noindex
      ? `${site.siteUrl}${meta.path === '/' ? '/' : meta.path}`
      : '';
  const absoluteImage =
    site.siteUrl && ogImagePath ? `${site.siteUrl}${ogImagePath}` : '';

  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`,
  );
  html = html.replace(
    /<meta\b[^>]*\bname="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
  );

  // Remove base social/canonical/robots tags; per-page tags are added below.
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:[^"]*"[^>]*>\s*/gi,
    '',
  );
  html = html.replace(
    /<meta\b[^>]*\bname="twitter:[^"]*"[^>]*>\s*/gi,
    '',
  );
  html = html.replace(/<meta\b[^>]*\bname="robots"[^>]*>\s*/gi, '');
  html = html.replace(/<link\b[^>]*\brel="canonical"[^>]*>\s*/gi, '');

  const tags = [
    `<meta name="robots" content="${
      noindex ? 'noindex, nofollow' : 'index, follow'
    }">`,
    `<meta name="author" content="${escapeHtml(business.name)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}">`,
    `<meta property="og:locale" content="en_AE">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(
      meta.description,
    )}">`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(
      meta.description,
    )}">`,
  ];

  if (canonical) {
    tags.unshift(`<link rel="canonical" href="${escapeHtml(canonical)}">`);
    tags.push(`<meta property="og:url" content="${escapeHtml(canonical)}">`);
  }

  if (absoluteImage) {
    tags.push(
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta property="og:image" content="${escapeHtml(absoluteImage)}">`,
      `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}">`,
    );
  } else {
    tags.push(`<meta name="twitter:card" content="summary">`);
  }

  const structuredData = buildStructuredData(ogImagePath, meta)
    .map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(item).replace(
          /</g,
          '\\u003c',
        )}</script>`,
    )
    .join('');

  html = html.replace('</head>', `${tags.join('\n    ')}\n${structuredData}\n</head>`);
  html = html.replace(
    /<div id="root">\s*<\/div>/,
    `<div id="root">${appHtml}</div>`,
  );

  return html;
};

const writeRobots = () => {
  let contents =
    '# Non-production build: do not index this deployment.\nUser-agent: *\nDisallow: /\n';
  if (!site.noindex) {
    contents = 'User-agent: *\nAllow: /\n';
    if (site.siteUrl) {
      contents += `\nSitemap: ${site.siteUrl}/sitemap.xml\n`;
    }
  }
  fs.writeFileSync(path.join(distDir, 'robots.txt'), contents);
};

const writeSitemap = () => {
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  if (!site.isProduction || !site.siteUrl) {
    if (fs.existsSync(sitemapPath)) fs.unlinkSync(sitemapPath);
    console.log(
      site.isProduction
        ? 'sitemap.xml skipped: no production site URL is configured.'
        : 'sitemap.xml skipped: set PUBLIC_SITE_URL for a production build to generate it.',
    );
    return;
  }

  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = INDEXABLE_ROUTES.map((route) => {
    const loc = `${site.siteUrl}${route.path === '/' ? '/' : route.path}`;
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(sitemapPath, xml);
  console.log(`sitemap.xml written with ${INDEXABLE_ROUTES.length} URLs.`);
};

const main = async () => {
  console.log('Building client bundle...');
  run(['build']);

  console.log('Building SSR bundle...');
  run([
    'build',
    '--ssr',
    'src/entry-server.jsx',
    '--outDir',
    'dist-ssr',
    '--emptyOutDir',
  ]);

  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const assetDir = path.join(distDir, 'assets');
  const assetFiles = fs.existsSync(assetDir)
    ? fs.readdirSync(assetDir)
    : [];
  const heroAsset = findAsset(
    assetFiles,
    'fan-motor-winding-service-5',
    '.jpg',
  );
  const ogImagePath = heroAsset ? `/assets/${heroAsset}` : '';

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry not found at ${ssrEntryPath}`);
  }
  const { render } = await import(
    `${pathToFileURL(ssrEntryPath).href}?t=${Date.now()}`
  );

  for (const meta of INDEXABLE_ROUTES) {
    const appHtml = render(meta.path);
    const html = buildHtml(template, meta, appHtml, ogImagePath);
    const outputPath =
      meta.path === '/'
        ? templatePath
        : path.join(distDir, meta.path.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html);

    if (!/<h1[\s>]/i.test(appHtml)) {
      throw new Error(`Prerender check failed: no H1 for ${meta.path}`);
    }
    if (!html.includes(escapeHtml(meta.title))) {
      throw new Error(`Prerender check failed: title missing for ${meta.path}`);
    }
    if (!html.includes(escapeHtml(meta.description))) {
      throw new Error(
        `Prerender check failed: description missing for ${meta.path}`,
      );
    }

    console.log(`Prerendered ${meta.path}`);
  }

  const notFoundHtml = buildHtml(
    template,
    NOT_FOUND_META,
    render('/404'),
    ogImagePath,
    { noindex: true },
  );
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
  console.log('Prerendered 404.html');

  writeRobots();
  writeSitemap();

  const siteStatus = site.siteUrl
    ? site.siteUrl
    : site.noindex
      ? 'not configured (noindex)'
      : 'not configured (indexable, no canonical or sitemap)';
  console.log(
    `Prerender complete. Site URL: ${siteStatus}. Services: ${SERVICES.length}.`,
  );
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
