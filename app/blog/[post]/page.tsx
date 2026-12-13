import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Footer, Header } from '../../components';
import { formatPostDate, getPublishedPost, postReadingTime, staticPostSlugs } from '../../../lib/posts';
import { siteName } from '../../../lib/brand';
import { absoluteUrl, articleMetadata, breadcrumbSchema, jsonLd, logoSchema, organizationId, shareImagePath } from '../../../lib/seo';

function renderInlineLinks(text: string): ReactNode[] {
    const parts: ReactNode[] = [];
    let offset = 0;

    for (const match of text.matchAll(/\[([^\]\r\n]+)\]\((\/(?:[a-z0-9]+(?:[/-][a-z0-9]+)*\/?)?)\)/g)) {
        const [markup, label, href] = match;
        const index = match.index;
        parts.push(text.slice(offset, index), <Link href={href} key={index}>{label}</Link>);
        offset = index + markup.length;
    }

    parts.push(text.slice(offset));
    return parts;
}

export async function generateStaticParams() {
    return Array.from(staticPostSlugs, (post) => ({ post }));
}
export async function generateMetadata({
    params,
}: {
    params: Promise<{ post: string }>;
}): Promise<Metadata> {
    const { post } = await params;
    const item = await getPublishedPost(post);
    return item
        ? articleMetadata(
              item.title,
              item.excerpt,
              `/blog/${post}`,
              item.published_at,
              item.cover_url || shareImagePath,
              item.updated_at,
          )
        : { robots: { index: false, follow: false } };
}

export default async function PostPage({
    params,
}: {
    params: Promise<{ post: string }>;
}) {
    const { post } = await params;
    const item = await getPublishedPost(post);
    if (!item) notFound();

    const date = formatPostDate(item.published_at);
    const related = {
        'corporate-website-design-cost': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
        'ecommerce-website-development-timeline': { href: '/services/ecommerce-website', label: 'خدمات طراحی سایت فروشگاهی' },
        'online-store-launch-checklist': { href: '/services/ecommerce-website', label: 'خدمات طراحی فروشگاه' },
        'ecommerce-website-cost-factors': { href: '/pricing', label: 'تعرفه طراحی سایت' },
        'corporate-website-content-plan': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
    }[post] ?? { href: '/services', label: 'خدمات طراحی سایت' };
    const url = absoluteUrl(`/blog/${post}`);
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: item.title,
                description: item.excerpt,
                datePublished: item.published_at || undefined,
                dateModified: item.updated_at || undefined,
                mainEntityOfPage: url,
                image: absoluteUrl(item.cover_url || shareImagePath),
                inLanguage: 'fa-IR',
                author: { '@type': 'Organization', name: siteName, url: absoluteUrl('/') },
                publisher: {
                    '@type': 'Organization',
                    '@id': organizationId,
                    name: siteName,
                    url: absoluteUrl('/'),
                    logo: logoSchema,
                },
            },
            breadcrumbSchema([
                { name: 'خانه', path: '/' },
                { name: 'مجله', path: '/blog' },
                { name: item.title, path: `/blog/${post}` },
            ]),
        ],
    };
    return (
        <>
            <Header />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
            />
            <main className="studio-subpage journal-article">
                <header className="subpage-hero article-hero">
                    <div className="container article-column">
                        <nav className="article-breadcrumb" aria-label="مسیر صفحه">
                            <Link href="/">خانه</Link><span aria-hidden="true">/</span>
                            <Link href="/blog">مجله وب‌ساز</Link>
                        </nav>
                        <p className="studio-kicker">{item.category}</p>
                        <h1>{item.title}</h1>
                        <p className="subpage-lead">{item.excerpt}</p>
                        <div className="article-meta">
                            <b>وب‌ساز</b>
                            {date && <time dateTime={item.published_at ?? undefined}>{date}</time>}
                            <span>{postReadingTime(item.content)}</span>
                        </div>
                    </div>
                </header>
                <article className="container article-column article-prose">
                    {item.cover_url && (
                        <figure className="article-illustration">
                            <div className="article-cover">
                                <Image
                                    src={item.cover_url}
                                    alt={item.cover_alt ?? ''}
                                    fill
                                    unoptimized={!item.cover_url.startsWith('/')}
                                    sizes="(max-width: 760px) 90vw, 750px"
                                />
                            </div>
                            {item.cover_credit && (
                                <figcaption className="article-photo-credit">
                                    عکس از{' '}
                                    <a href={item.cover_credit.source} target="_blank" rel="noreferrer" dir="auto">
                                        {item.cover_credit.photographer}
                                    </a>
                                </figcaption>
                            )}
                        </figure>
                    )}
                    {item.content.trim().split(/\r?\n\s*\r?\n/).map((block, index) => {
                        if (block.startsWith('## ')) return <h2 key={index}>{block.slice(3)}</h2>;
                        const lines = block.split(/\r?\n/);
                        if (lines.every((line) => line.startsWith('- '))) {
                            return (
                                <ul key={index}>
                                    {lines.map((line, listIndex) => (
                                        <li key={listIndex}>{renderInlineLinks(line.slice(2))}</li>
                                    ))}
                                </ul>
                            );
                        }
                        return <p key={index}>{renderInlineLinks(block)}</p>;
                    })}
                    <aside className="article-cta">
                        <h2>برای اجرای پروژه آماده‌اید؟</h2>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href="/contact">درخواست مشاوره و برآورد</Link>
                            <Link className="studio-button studio-button-outline" href={related.href}>{related.label}</Link>
                        </div>
                    </aside>
                    <Link className="subpage-link" href="/blog">بازگشت به مجله وب‌ساز ←</Link>
                </article>
            </main>
            <Footer />
        </>
    );
}
