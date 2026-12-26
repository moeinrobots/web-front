import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '../lib/seo';
import { portfolio } from './data';
import { getPublishedPosts } from '../lib/posts';
import { storefronts } from './portfolio/storefronts';
import { servicePages } from './services/service-data';

// Date of the public copy revision, not the build time.
const copyRevision = '2026-12-26';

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
    const guides = posts.map(post => ({
        url: absoluteUrl(`/blog/${post.slug}`),
        lastModified: validPostDate(post.updated_at) ?? validPostDate(post.published_at),
        images: post.cover_url?.startsWith('/blog/covers/') ? [absoluteUrl(post.cover_url)] : undefined,
    }));
    const latestGuide = Math.max(Date.parse(copyRevision), ...guides.map(guide => guide.lastModified?.getTime() ?? 0));
    return [
        ...routes.map(path => ({
            url: absoluteUrl(path),
            lastModified: path === '/blog' ? new Date(latestGuide) : copyRevision,
        })),
        ...[...portfolio, ...storefronts.filter(item => item.caseStudy)].map(item => ({
            url: absoluteUrl(`/portfolio/${item.slug}`),
            lastModified: copyRevision,
            images: [absoluteUrl(item.cover_url), absoluteUrl(`/portfolio/mobile/${item.slug}.webp`)],
        })),
        ...guides,
    ];
}
