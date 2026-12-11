import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '../lib/seo';
import { portfolio } from './data';
import { getPublishedPosts } from '../lib/posts';
import { servicePages } from './services/service-data';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    if (!indexable) return [];
    const posts = await getPublishedPosts();
    const routes = [
        '/',
        '/services',
        '/portfolio',
        '/pricing',
        '/about',
        '/contact',
        '/blog',
        ...Object.keys(servicePages).map((slug) => `/services/${slug}`),
    ];
    return [
        ...routes.map((url) => ({
            url: absoluteUrl(url),
        })),
        ...portfolio.map((item) => ({
            url: absoluteUrl(`/portfolio/${item.slug}`),
        })),
        ...posts
            .map((p) => ({
                url: absoluteUrl(`/blog/${p.slug}`),
            })),
    ];
}
