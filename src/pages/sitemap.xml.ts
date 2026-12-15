import { calculators } from '../data/calculators';
import { guides, hubs, trustPages } from '../data/site';
import { publishedBlogPosts } from '../data/content';

export const prerender = true;

const xmlEscape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  const origin = import.meta.env.PUBLIC_SITE_URL?.trim().replace(/\/$/, '');
  if (!origin || origin.includes('workers.dev')) return new Response('Sitemap is disabled until a production origin is configured.', { status: 404 });
  const paths = ['/', ...hubs.map((hub) => '/' + hub.slug + '/'), ...calculators.map((calculator) => '/' + calculator.slug + '/'), '/guides/', ...guides.map((guide) => '/guides/' + guide.slug + '/'), '/calculators/', ...trustPages.map((page) => '/' + page.slug + '/'), ...publishedBlogPosts.map((post) => '/blog/' + post.slug + '/')];
  const body = paths.map((path) => '<url><loc>' + xmlEscape(origin + path) + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + body + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
