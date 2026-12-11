import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '../lib/seo';
import { portfolio, posts as fallbackPosts } from './data';
import { getCollection } from '../lib/api';
import type { Post } from './blog/page';
import { servicePages } from './services/service-data';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    if (!indexable) return [];
    const posts = await getCollection<Post>('posts', fallbackPosts);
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
            .filter((p) => p.is_published !== false)
            .map((p) => ({
                url: absoluteUrl(`/blog/${p.slug}`),
            })),
    ];
}
