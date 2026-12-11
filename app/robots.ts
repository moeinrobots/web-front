import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '../lib/seo';

export default function robots(): MetadataRoute.Robots {
    const production = indexable && process.env.NODE_ENV === 'production';
    return {
        rules: {
            userAgent: '*',
            allow: production ? '/' : undefined,
            disallow: production ? '/api/' : '/',
        },
        sitemap: production ? absoluteUrl('/sitemap.xml') : undefined,
    };
}
