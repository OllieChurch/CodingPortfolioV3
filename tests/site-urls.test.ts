import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { navLinks } from '../src/data/navLinks';
import { getCanonicalUrl, getSitemapUrls } from '../src/data/siteUrls';

const site = new URL('https://olliechurch.co.uk');
const root = join(__dirname, '..');

describe('Canonical addresses', () => {
    it('end in one slash, whether or not the path does', () => {
        expect(getCanonicalUrl('/', site)).toBe('https://olliechurch.co.uk/');
        expect(getCanonicalUrl('/blog', site)).toBe('https://olliechurch.co.uk/blog/');
        expect(getCanonicalUrl('/blog/', site)).toBe('https://olliechurch.co.uk/blog/');
    });
});

describe('Sitemap', () => {
    const post = (id: string, date: string, published: boolean) => ({
        id,
        data: { date: new Date(date), published },
    });

    it('lists the main pages, then published posts newest first, and no unpublished ones', () => {
        const urls = getSitemapUrls(
            [post('Older', '2026-01-01', true), post('draft', '2026-02-01', false), post('newer', '2026-03-01', true)],
            site,
        );
        expect(urls).toEqual([
            'https://olliechurch.co.uk/',
            'https://olliechurch.co.uk/blog/',
            'https://olliechurch.co.uk/work/',
            'https://olliechurch.co.uk/contact/',
            'https://olliechurch.co.uk/blog/newer/',
            'https://olliechurch.co.uk/blog/older/',
        ]);
    });

    // The sitemap takes the main pages from the navigation, so a page added
    // without a navigation link would be missing from it.
    it('covers every top-level page except the 404 page', () => {
        const pages = readdirSync(join(root, 'src', 'pages'))
            .filter((file) => file.endsWith('.astro') && file !== '404.astro')
            .map((file) => (file === 'index.astro' ? '/' : `/${file.replace('.astro', '')}`));
        expect(navLinks.map((link) => link.href)).toEqual(expect.arrayContaining(pages));
    });

    it('is named in robots.txt', () => {
        const robots = readFileSync(join(root, 'public', 'robots.txt'), 'utf-8');
        expect(robots).toContain(`Sitemap: ${new URL('/sitemap.xml', site).href}`);
    });
});
