import { quoteLink } from '../../quote-link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleBody } from '../article-body';
import { Footer, Header } from '../../components';
import { formatPostDate, getPublishedPost, getPublishedPosts, postReadingTime, staticPostSlugs } from '../../../lib/posts';
import { siteName } from '../../../lib/brand';
import { absoluteUrl, articleMetadata, breadcrumbSchema, jsonLd, logoSchema, organizationId, shareImagePath } from '../../../lib/seo';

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
    const furtherReading: Record<string, string[]> = {
        'corporate-website-design-cost': ['corporate-website-content-plan', 'website-project-brief'],
        'corporate-website-content-plan': ['homepage-structure', 'corporate-website-design-cost'],
        'website-project-brief': ['corporate-website-design-cost', 'ecommerce-website-cost-factors'],
        'homepage-structure': ['website-redesign-signs', 'corporate-website-content-plan'],
        'website-redesign-signs': ['technical-seo-basics', 'website-project-brief'],
        'technical-seo-basics': ['website-redesign-signs', 'homepage-structure'],
        'ecommerce-website-development-timeline': ['online-store-launch-checklist', 'ecommerce-website-cost-factors'],
        'online-store-launch-checklist': ['technical-seo-basics', 'ecommerce-website-development-timeline'],
        'ecommerce-website-cost-factors': ['ecommerce-website-development-timeline', 'online-store-launch-checklist'],
    };
    const preferred = furtherReading[post] ?? [];
    const score = (entry: typeof posts[number]) => {
        const rank = preferred.indexOf(entry.slug);
        return rank >= 0 ? 10 - rank : Number(entry.category === item.category);
    };
    const suggestions = posts.filter(entry => entry.slug !== post)
        .sort((a, b) => score(b) - score(a)).slice(0, 2);
    const related = {
        'corporate-website-design-cost': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
        'ecommerce-website-development-timeline': { href: '/services/ecommerce-website', label: 'خدمات طراحی سایت فروشگاهی' },
        'online-store-launch-checklist': { href: '/services/ecommerce-website', label: 'خدمات طراحی فروشگاه' },
        'ecommerce-website-cost-factors': { href: '/pricing', label: 'تعرفه طراحی سایت' },
        'corporate-website-content-plan': { href: '/services/corporate-website', label: 'خدمات طراحی سایت شرکتی' },
        'technical-seo-basics': { href: '/services/seo', label: 'خدمات سئو' },
        'homepage-structure': { href: '/services/wordpress', label: 'طراحی سایت با وردپرس' },
        'website-redesign-signs': { href: '/services/ui-ux', label: 'بازطراحی رابط کاربری سایت' },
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
                                <Link href="/about">وب‌ساز</Link>
                                {date && <time dateTime={item.published_at ?? undefined}>انتشار {date}</time>}
                                {item.updated_at && formatPostDate(item.updated_at) !== date && (
                                    <time dateTime={item.updated_at}>به‌روزرسانی {formatPostDate(item.updated_at)}</time>
                                )}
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
                        <ArticleBody blocks={blocks} />
                        <aside className="article-cta">
                            <h2>{store ? 'برای فروشگاهتان برآورد هزینه می‌خواهید؟' : 'برای سایتتان از کجا شروع کنیم؟'}</h2>
                            <p>{store ? 'برای برآورد هزینهٔ فروشگاه، نوع کالاها و روش ارسال را بنویسید.' : 'با توضیح کوتاهی دربارهٔ کسب‌وکارتان، برآورد هزینه و زمان اجرا را دریافت کنید.'}</p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href={quoteLink('/blog/'+post)}>درخواست برآورد رایگان</Link>
                                <Link className="studio-button studio-button-outline" href={related.href}>{related.label}</Link>
                            </div>
                        </aside>
                        <Link className="subpage-link" href="/blog">بازگشت به مجله وب‌ساز</Link>
                    </article>
                </div>
                {suggestions.length > 0 && <section className="container reading-more">
                    <h2>برای مطالعهٔ بیشتر</h2>
                    <div className="choice-grid">
                        {suggestions.map(entry => (
                            <Link key={entry.slug} href={`/blog/${entry.slug}`}>
                                <span>{entry.category} · {postReadingTime(entry.content)}</span>
                                <h3>{entry.title}</h3>
                                <span>خواندن مقاله</span>
                            </Link>
                        ))}
                    </div>
                </section>}
            </main>
            <Footer />
        </>
    );
}
