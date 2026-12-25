import { ArticleLibrary } from './article-library';
import Image from 'next/image';
import Link from 'next/link';
import { Footer, Header } from '../components';
import { formatPostDate, getPublishedPosts, postReadingTime, type Post } from '../../lib/posts';
import { pageMetadata } from '../../lib/seo';

const blogMetadata = pageMetadata(
    'مجله طراحی سایت و فروشگاه اینترنتی',
    'راهنمای راه‌اندازی فروشگاه اینترنتی، برآورد هزینه طراحی سایت و آماده‌کردن محتوای سایت شرکتی را در مجله وب‌ساز بخوانید.',
    '/blog',
);

export const metadata = {
    ...blogMetadata,
    alternates: {
        ...blogMetadata.alternates,
        types: { 'application/rss+xml': '/feed' },
    },
};

function PostCard({ post, priority }: { post: Post; priority: boolean }) {
    const date = formatPostDate(post.published_at);
    const href = `/blog/${post.slug}`;

    return (
        <article className="journal-card">
            <div className="journal-cover">
                {post.cover_url ? (
                    <Image
                        src={post.cover_url}
                        alt={post.cover_alt ?? ''}
                        fill
                        unoptimized={!post.cover_url.startsWith('/')}
                        sizes="(max-width: 540px) 92vw, (max-width: 900px) 46vw, 32vw"
                        preload={priority}
                    />
                ) : <div className="journal-letter" aria-hidden="true">وب<span>‌ساز</span></div>}
            </div>
            <div className="journal-card-body">
                <p className="journal-category">{post.category}</p>
                <h3><Link href={href}>{post.title}</Link></h3>
                <p className="journal-excerpt">{post.excerpt}</p>
                <div className="journal-card-footer">
                    <span>{date && <time dateTime={post.published_at ?? undefined}>{date} · </time>}{postReadingTime(post.content)}</span>
                    <span className="journal-arrow" aria-hidden="true">←</span>
                </div>
            </div>
        </article>
    );
}

export default async function BlogPage() {
    const posts = await getPublishedPosts();
    const picks = [
        ['corporate-website-design-cost', 'طراحی سایت شرکتی چقدر هزینه دارد؟'],
        ['ecommerce-website-development-timeline', 'ساخت فروشگاه چقدر طول می‌کشد؟'],
        ['website-project-brief', 'برای سفارش سایت چه چیزهایی آماده کنم؟'],
    ].filter(([slug]) => posts.some(post => post.slug === slug));

    return (
        <>
            <Header />
            <main className="studio-subpage journal-page">
                <header className="journal-hero">
                    <div className="container journal-intro">
                        <div>
                            <p className="studio-kicker">راهنمای تصمیم‌گیری برای صاحبان کسب‌وکار</p>
                            <h1>مجلهٔ <em>وب‌ساز</em></h1>
                            <p className="subpage-lead">از برآورد بودجه تا اولین سفارش آنلاین، با مثال‌های واقعی ببینید برای راه‌اندازی سایتتان چه تصمیم‌هایی باید بگیرید.</p>
                        </div>
                        {picks.length > 0 && <nav aria-label="راهنماهای پیشنهادی">
                            {picks.map(([slug, label]) => (
                                <Link key={slug} href={`/blog/${slug}`}>{label}<span aria-hidden="true">←</span></Link>
                            ))}
                        </nav>}
                    </div>
                </header>
                <ArticleLibrary entries={posts.map(({slug, title, category, excerpt}, index) => ({
                    slug, title, category, excerpt, card: <PostCard post={posts[index]} priority={index === 0} />
                }))} />
                <section className="container subpage-cta">
                    <div><h2>برای سایت خودتان برنامه‌ریزی می‌کنید؟</h2>
                        <p>نوع فعالیت و امکاناتی را که نیاز دارید بنویسید تا زمان و هزینهٔ اجرا را بررسی کنم.</p></div>
                    <Link href="/contact#project-form" className="studio-button studio-button-light">درخواست برآورد رایگان</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
