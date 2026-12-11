import { getPublishedPosts } from '../../lib/posts';
import { siteName } from '../../lib/brand';
import { absoluteUrl } from '../../lib/seo';

const xmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
};

function escapeXml(text: string) {
    return text.replace(/[&<>"']/g, (character) => xmlEntities[character]);
}

export async function GET() {
    const url = absoluteUrl('/blog');
    const self = absoluteUrl('/feed');
    const posts = await getPublishedPosts();
    const items = posts.map((post) => {
        const link = escapeXml(absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`));
        const published = post.published_at ? new Date(post.published_at) : null;
        const date = published && Number.isFinite(published.getTime())
            ? `<pubDate>${published.toUTCString()}</pubDate>`
            : '';

        return `<item><title>${escapeXml(post.title)}</title><link>${link}</link><guid>${link}</guid><description>${escapeXml(post.excerpt)}</description>${date}</item>`;
    });

    return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>مجله ${escapeXml(siteName)}</title>
    <link>${escapeXml(url)}</link>
    <atom:link href="${escapeXml(self)}" rel="self" type="application/rss+xml" />
    <description>مقاله‌های طراحی سایت، فروشگاه اینترنتی و سئو</description>
    <language>fa-IR</language>
    ${items.join('\n    ')}
  </channel>
</rss>`, {
        headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
    });
}
