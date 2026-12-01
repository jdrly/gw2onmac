import type { APIRoute } from 'astro';

// /sitemap.xml lists every page in src/pages, so a new page shows up here without an edit.
// lastmod is the build time: the site rebuilds only when it or a release changes.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '$1'))
  .filter((path) => !path.split('/').some((part) => part.startsWith('_') || part.includes('[')))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const lastmod = new Date().toISOString();
  const urls = pages
    .map((path) => `  <url>\n    <loc>${new URL(path, site)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
