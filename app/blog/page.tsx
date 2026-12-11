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

function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
    const Heading = featured ? 'h2' : 'h3';
    const date = formatPostDate(post.published_at);
    const href = `/blog/${post.slug}`;

    return (
        <article className={featured ? 'journal-card journal-featured' : 'journal-card'}>
            <div className="journal-cover" aria-hidden="true">
                {post.cover_url
                    ? <div className="journal-screenshot">
                          <Image
                              src={post.cover_url}
                              alt=""
                              fill
                              unoptimized={!post.cover_url.startsWith('/')}
                              sizes={featured ? '(max-width: 740px) 85vw, 42vw' : '(max-width: 740px) 80vw, 27vw'}
                              preload={featured}
                          />
                      </div>
                    : <div className="journal-letter">وب<span>‌ساز</span></div>}
            </div>
            <div className="journal-card-body">
                <p className="journal-category">{post.category}</p>
                <Heading><Link href={href}>{post.title}</Link></Heading>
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
    const [featured, ...posts] = await getPublishedPosts();

    return (
        <>
            <Header />
            <main className="studio-subpage journal-page">
                <header className="subpage-hero journal-hero">
                    <div className="container">
                        <h1>مجله وب‌ساز</h1>
                        <p className="subpage-lead">
                            راهنماهای عملی برای سفارش طراحی سایت، راه‌اندازی فروشگاه اینترنتی و مدیریت محتوای سایت.
                        </p>
                    </div>
                </header>
                <section className="container journal-content" aria-labelledby="latest-posts">
                    {featured && <PostCard post={featured} featured />}
                    <h2 id="latest-posts">مقاله‌های مجله</h2>
                    <div className="journal-grid">
                        {posts.map((post) => <PostCard key={post.slug} post={post} />)}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
