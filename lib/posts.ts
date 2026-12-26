import { withGuideCopy } from '../app/blog/guide-copy';
import { editorialPosts } from '../app/blog/editorial-posts';
import { postCovers } from '../app/blog/post-covers';
import { posts as fallbackPosts } from '../app/data';
import { getCollection, getItemOrNull } from './api';

export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    cover_url?: string | null;
    cover_alt?: string;
    cover_credit?: { photographer: string; source: string };
    published_at?: string | null;
    updated_at?: string | null;
    is_published?: boolean;
};

const editorialBySlug = new Map<string, Post>(editorialPosts.map((post) => [post.slug, post]));

function preparePost(source: Post): Post {
    const edited = withGuideCopy(source);
    // The existing guides were revised on this date. Keep later CMS edits intact.
    const revised = editorialBySlug.has(source.slug) || edited.content !== source.content;
    const revision = '2026-12-26T23:06:11+03:30';
    const post = revised && Date.parse(edited.updated_at || edited.published_at || '') < Date.parse(revision)
        ? { ...edited, updated_at: revision }
        : edited;
    const cover = postCovers.get(post.slug);
    if (!cover || post.cover_url) return post;

    return {
        ...post,
        cover_url: `/blog/covers/${post.slug}.webp`,
        cover_alt: cover.alt,
        cover_credit: { photographer: cover.photographer, source: cover.source },
    };
}

export const staticPostSlugs = new Set([
    ...editorialBySlug.keys(),
    ...fallbackPosts.map((post) => post.slug),
]);

export async function getPublishedPosts(): Promise<Post[]> {
    const posts = await getCollection<Post>('posts', fallbackPosts);
    return [
        ...editorialPosts,
        ...posts.filter((post) => post.is_published !== false && !editorialBySlug.has(post.slug)),
    ]
        .sort((a, b) => (Date.parse(b.published_at ?? '') || 0) - (Date.parse(a.published_at ?? '') || 0))
        .map(preparePost);
}

export async function getPublishedPost(slug: string) {
    const editorial = editorialBySlug.get(slug);
    if (editorial) return preparePost(editorial);

    const fallback = fallbackPosts.find((post) => post.slug === slug);
    const post = await getItemOrNull<Post>('posts', slug, fallback);
    return post && post.is_published !== false ? preparePost(post) : null;
}

const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Tehran',
});

export function formatPostDate(value?: string | null) {
    const date = value ? new Date(value) : null;
    return date && Number.isFinite(date.getTime()) ? dateFormatter.format(date) : '';
}

export function postReadingTime(content: string) {
    const minutes = Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 175));
    return `${minutes.toLocaleString('fa-IR')} دقیقه مطالعه`;
}
