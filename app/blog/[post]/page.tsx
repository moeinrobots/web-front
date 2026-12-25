import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Footer, Header } from '../../components';
import { formatPostDate, getPublishedPost, getPublishedPosts, postReadingTime, staticPostSlugs } from '../../../lib/posts';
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
    const [item, posts] = await Promise.all([getPublishedPost(post), getPublishedPosts()]);
    if (!item) notFound();

    const date = formatPostDate(item.published_at);
    const blocks = item.content.trim().split(/\r?\n\s*\r?\n/);
    const sections = blocks.flatMap((block, index) => block.startsWith('## ')
        ? [{id: 'section-' + index, label: block.slice(3)}] : []);
    const contents = <ol>{sections.map(({id, label}) =>
        <li key={id}><a href={'#' + id}>{label.replace(/^[۰-۹0-9]+\.\s*/, '')}</a></li>
    )}</ol>;
    const store = /^(online-store|ecommerce)/.test(post);
    const score = (entry: typeof posts[number]) =>
        Number(entry.category === item.category) + Number(store && /^(online-store|ecommerce)/.test(entry.slug));
    const suggestions = posts.filter(entry => entry.slug !== post)
        .sort((a, b) => score(b) - score(a)).slice(0, 2);
    const related = {
        'corporate-website-design-cost': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
        'ecommerce-website-development-timeline': { href: '/services/ecommerce-website', label: 'خدمات طراحی سایت فروشگاهی' },
        'online-store-launch-checklist': { href: '/services/ecommerce-website', label: 'خدمات طراحی فروشگاه' },
        'ecommerce-website-cost-factors': { href: '/pricing', label: 'تعرفه طراحی سایت' },
        'corporate-website-content-plan': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
        'technical-seo-basics': { href: '/services/seo', label: 'خدمات سئو' },
        'website-project-brief': { href: '/pricing', label: 'مقایسهٔ تعرفه‌ها' },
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
                    <div className={item.cover_url ? 'container reading-hero' : 'container article-column'}>
                        <div>
                            <nav className="article-breadcrumb" aria-label="مسیر صفحه">
                                <Link href="/">خانه</Link><span aria-hidden="true">/</span>
                                <Link href="/blog">مجله وب‌ساز</Link>
                            </nav>
                            <p className="studio-kicker">{item.category}</p>
                            <h1>{item.title}</h1>
                            <p className="subpage-lead">{item.excerpt}</p>
                            <div className="article-meta">
                                <Link href="/about">طراح وب‌ساز</Link>
                                {date && <time dateTime={item.published_at ?? undefined}>{date}</time>}
                                <span>{postReadingTime(item.content)}</span>
                            </div>
                        </div>
                        {item.cover_url && (
                            <figure className="article-illustration">
                                <div className="article-cover">
                                    <Image
                                        src={item.cover_url}
                                        alt={item.cover_alt ?? ''}
                                        fill
                                        unoptimized={!item.cover_url.startsWith('/')}
                                        preload
                                        sizes="(max-width: 860px) 92vw, 44vw"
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
                    </div>
                </header>
                <div className={sections.length ? 'container reading-layout' : 'container article-column'}>
                    {sections.length > 0 && <nav className="reading-index" aria-label="فهرست مقاله">
                        <div><strong>در این مقاله</strong>{contents}</div>
                        <details><summary>فهرست مقاله</summary>{contents}</details>
                    </nav>}
                    <article className="article-prose">
                        {blocks.map((block, index) => {
                            if (block.startsWith('## ')) return <h2 id={'section-' + index} key={index}>{block.slice(3)}</h2>;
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
                            <h2>{store ? 'برای فروشگاهتان برآورد هزینه می‌خواهید؟' : 'برای سایتتان از کجا شروع کنیم؟'}</h2>
                            <p>{store ? 'نوع محصولات و روش ارسال را بنویسید تا امکانات و هزینهٔ اجرا را بررسی کنم.' : 'کمی دربارهٔ کسب‌وکارتان بنویسید تا دربارهٔ امکانات، هزینه و زمان اجرا صحبت کنیم.'}</p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href={store ? '/contact?project=store#project-form' : '/contact#project-form'}>درخواست برآورد رایگان</Link>
                                <Link className="studio-button studio-button-outline" href={related.href}>{related.label}</Link>
                            </div>
                        </aside>
                        <Link className="subpage-link" href="/blog">بازگشت به مجله وب‌ساز ←</Link>
                    </article>
                </div>
                {suggestions.length > 0 && <section className="container reading-more">
                    <h2>برای مطالعهٔ بیشتر</h2>
                    <div className="choice-grid">
                        {suggestions.map(entry => (
                            <Link key={entry.slug} href={`/blog/${entry.slug}`}>
                                <span>{entry.category} · {postReadingTime(entry.content)}</span>
                                <h3>{entry.title}</h3>
                                <span>خواندن مقاله ←</span>
                            </Link>
                        ))}
                    </div>
                </section>}
            </main>
            <Footer />
        </>
    );
}
