// Static: built at deploy time and served from the CDN.
export const prerender = true;

import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPostUrl, sortPostsByDateDesc } from '../data/posts';
import { getCanonicalUrl } from '../data/siteUrls';

export const GET: APIRoute = async ({ site }) => {
    const posts = sortPostsByDateDesc(await getCollection('blog'));
    return rss({
        title: 'Blog // Ollie',
        description: 'All blog posts by Ollie.',
        site: site!,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            pubDate: post.data.date,
            link: getCanonicalUrl(getPostUrl(post.id), site!),
        })),
    });
};
