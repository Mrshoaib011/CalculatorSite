export const prerender = true;

export function GET() {
  const origin = import.meta.env.PUBLIC_SITE_URL?.trim().replace(/\/$/, '');
  if (!origin || origin.includes('workers.dev')) return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response('User-agent: *\nDisallow: /admin/\nDisallow: /api/\nSitemap: ' + origin + '/sitemap.xml\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
