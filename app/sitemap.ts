import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '../lib/seo';
import { portfolio } from './data';
import { getPublishedPosts } from '../lib/posts';
import { storefronts } from './portfolio/storefronts';
import { servicePages } from './services/service-data';

const updatedPages: Record<string, string> = {
    '/': '2026-12-25',
    '/contact': '2026-12-25',
    '/about': '2026-12-25',
    '/services/seo': '2026-12-23',
    '/services/custom-website': '2026-12-25',
    '/services/ui-ux': '2026-12-23',
    '/portfolio': '2026-12-25',
    '/pricing': '2026-12-13',
    '/services/corporate-website': '2026-12-25',
    '/services/ecommerce-website': '2026-12-25',
};

function validPostDate(value?: string | null) {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
}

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
        ...routes.map((path) => ({
            url: absoluteUrl(path),
            lastModified: updatedPages[path],
        })),
        ...portfolio.map((item) => ({
            url: absoluteUrl(`/portfolio/${item.slug}`),
            lastModified: '2026-12-23',
        })),
        ...storefronts.filter((item) => item.caseStudy).map((item) => ({
            url: absoluteUrl(`/portfolio/${item.slug}`),
            lastModified: ['goliranin', 'azaryadak98', 'isatisbargh'].includes(item.slug) ? '2026-12-23' : '2026-12-25',
        })),
        ...posts.map((post) => ({
            url: absoluteUrl(`/blog/${post.slug}`),
            lastModified: validPostDate(post.updated_at) ?? validPostDate(post.published_at),
        })),
    ];
}
