import type { APIRoute } from 'astro';

// A one-page site: the sitemap lists the home page once a public SITE_URL exists.
export const GET: APIRoute = ({ site }) => {
  const urls = site ? `  <url><loc>${new URL('/', site).href}</loc></url>\n` : '';
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
