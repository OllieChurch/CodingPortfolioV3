// Static: built at deploy time and served from the CDN.
export const prerender = true;

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getSitemapUrls } from '../data/siteUrls';

// Built from the blog collection rather than with @astrojs/sitemap, which only
// sees page addresses and so can't tell that a post is unpublished.
export const GET: APIRoute = async ({ site }) => {
    const urls = getSitemapUrls(await getCollection('blog'), site!);
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
    return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
