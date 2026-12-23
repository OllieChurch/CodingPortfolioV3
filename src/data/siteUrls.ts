import { navLinks } from './navLinks';
import { getPostUrl, sortPostsByDateDesc, type PostLike } from './posts';

/**
 * The one address search engines and feed readers should use for a page.
 *
 * Netlify redirects /blog to /blog/, so the address ends in a slash. The
 * canonical links, the feed and the sitemap all use this, so they always match.
 */
export function getCanonicalUrl(path: string, site: URL): string {
    return new URL(path.endsWith('/') ? path : `${path}/`, site).href;
}

/** Every address the sitemap lists: the main pages, then the published posts, newest first. */
export function getSitemapUrls<T extends PostLike & { id: string }>(posts: T[], site: URL): string[] {
    return [
        ...navLinks.map((link) => link.href),
        ...sortPostsByDateDesc(posts).map((post) => getPostUrl(post.id)),
    ].map((path) => getCanonicalUrl(path, site));
}
