import { editorialPosts } from '../app/blog/editorial-posts';
import { posts as fallbackPosts } from '../app/data';
import { getCollection, getItemOrNull } from './api';

export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    cover_url?: string | null;
    published_at?: string | null;
    updated_at?: string | null;
    is_published?: boolean;
};

const editorialBySlug = new Map<string, Post>(editorialPosts.map((post) => [post.slug, post]));

export const staticPostSlugs = new Set([
    ...editorialBySlug.keys(),
    ...fallbackPosts.map((post) => post.slug),
]);

export async function getPublishedPosts(): Promise<Post[]> {
    const posts = await getCollection<Post>('posts', fallbackPosts);
    return [
        ...editorialPosts,
        ...posts.filter((post) => post.is_published !== false && !editorialBySlug.has(post.slug)),
    ];
}

export async function getPublishedPost(slug: string) {
    const editorial = editorialBySlug.get(slug);
    if (editorial) return editorial;

    const fallback = fallbackPosts.find((post) => post.slug === slug);
    const post = await getItemOrNull<Post>('posts', slug, fallback);
    return post?.is_published === false ? null : post;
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
