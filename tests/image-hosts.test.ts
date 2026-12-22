import { describe, it, expect } from 'vitest';
import { isResizableImage } from '../src/data/imageHosts';

describe('isResizableImage', () => {
    it('accepts images on the Dev.to upload hosts', () => {
        expect(isResizableImage('https://dev-to-uploads.s3.amazonaws.com/uploads/articles/a.png')).toBe(true);
        expect(isResizableImage('https://dev-to-uploads.s3.us-east-2.amazonaws.com/uploads/articles/a.jpg')).toBe(true);
    });

    it('leaves other hosts, insecure URLs and local paths alone', () => {
        expect(isResizableImage('https://www.eventbrite.com/e/_next/image?url=x')).toBe(false);
        expect(isResizableImage('https://dev-to-uploads.s3.amazonaws.com.example.com/a.png')).toBe(false);
        expect(isResizableImage('http://dev-to-uploads.s3.amazonaws.com/a.png')).toBe(false);
        expect(isResizableImage('/og-default.jpg')).toBe(false);
    });
});
