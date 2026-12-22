/**
 * Hosts whose images Netlify's Image CDN may fetch and resize for us.
 *
 * astro.config.mjs passes this list to Netlify, and ResponsiveImage uses it to
 * decide which images to send through the CDN. Netlify refuses any other host,
 * so those images are loaded directly from their original URL instead.
 */
export const RESIZABLE_IMAGE_HOSTS = [
  'dev-to-uploads.s3.amazonaws.com',
  'dev-to-uploads.s3.us-east-2.amazonaws.com',
];

/** Check whether an image URL can be resized by the image CDN. */
export function isResizableImage(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === 'https:' && RESIZABLE_IMAGE_HOSTS.includes(hostname);
  } catch {
    return false;
  }
}
