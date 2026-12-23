import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header, Icon, PageHero } from '../../components';
import { portfolio } from '../../data';
import { getItem } from '../../../lib/api';
import type { Metadata } from 'next';
import { absoluteUrl, breadcrumbSchema, jsonLd, pageMetadata } from '../../../lib/seo';
import { ProjectPreview, type PortfolioItem } from '../project-card';
import { storefrontCaseStudies, type StorefrontCaseStudy } from '../storefront-case-studies';
import { storefronts } from '../storefronts';

const examples: Record<string, [string, string]> = {
    'jamin-carpet': ['فرش', 'مشتری ممکن است یک طرح را برای پذیرایی و راهرو بخواهد. در کاتالوگ جامین، انتخاب اندازه و رنگ در کنار مشخصات فنی به او کمک می‌کند همان طرح را در ابعاد مناسب هر فضا بررسی کند.'],
    shikotip: ['عطر و ادکلن', 'در شیکوتیپ، خریدار آشنا با برند زارا می‌تواند سراغ مجموعه‌های آن برود. برای کسی که نام عطر را به خاطر ندارد، دسته‌بندی بر اساس رایحه نقطهٔ شروع دیگری برای انتخاب است.'],
    bamshi: ['پوشاک', 'در ویترین بامشی، عکس مدل‌ها نقش اصلی را دارد. مشتری روی موبایل ابتدا برش و ظاهر لباس‌ها را در هر مجموعه مقایسه می‌کند و سپس مدل دلخواهش را برای بررسی بیشتر انتخاب می‌کند.'],
    'rooznameh-divari': ['لوازم‌تحریر', 'برای خرید مدرسه، تفکیک نوشت‌افزار، کتاب و اکسسوری انتخاب را ساده‌تر می‌کند. در روزنامه دیواری، راهنمای خرید در کنار دسته‌بندی‌ها به والدینی کمک می‌کند که هنوز محصول مشخصی انتخاب نکرده‌اند.'],
};

function projectTitle(slug: string, name: string) {
    return examples[slug] ? `طراحی سایت فروشگاهی ${examples[slug][0]} | ${name}` : name;
}

export function generateStaticParams() {
    return [...portfolio, ...storefronts.filter((item) => item.caseStudy)]
        .map(({ slug }) => ({ project: slug }));
}
export async function generateMetadata({
    params,
}: {
    params: Promise<{ project: string }>;
}): Promise<Metadata> {
    const { project } = await params;
    const storefront = storefronts.find((p) => p.slug === project && p.caseStudy);
    const study = storefront && storefrontCaseStudies[project];
    if (storefront && study) {
        return pageMetadata(study.title, study.description, `/portfolio/${project}`, storefront.cover_url);
    }
    const item = portfolio.find((p) => p.slug === project);
    return item
        ? pageMetadata(
              projectTitle(project, item.title),
              item.description || item.result,
              `/portfolio/${project}`,
              item.cover_url,
          )
        : { robots: { index: false, follow: false } };
}
export default async function ProjectPage({
    params,
}: {
    params: Promise<{ project: string }>;
}) {
    const { project } = await params;
    const storefront = storefronts.find((p) => p.slug === project && p.caseStudy);
    const study = storefront && storefrontCaseStudies[project];
    if (storefront && study) {
        return <StorefrontCasePage item={storefront} study={study} />;
    }
    const fallback = portfolio.find((p) => p.slug === project);
    if (!fallback) notFound();
    const item = await getItem('projects', project, fallback);
    const schema = {
        '@context': 'https://schema.org',
        ...breadcrumbSchema([
            { name: 'خانه', path: '/' },
            { name: 'نمونه‌کارها', path: '/portfolio' },
            { name: item.title, path: `/portfolio/${project}` },
        ]),
    };
    return (
        <>
            <Header />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
            />
            <main>
                <PageHero
                    kicker="مطالعه موردی"
                    title={projectTitle(project, item.title)}
                    text={item.result}
                />
                <section className="section container case-study">
                    <div className="case-show case-device-show">
                        <ProjectPreview
                            item={{ ...item, slug: project, cover_url: item.cover_url || fallback.cover_url }}
                            sizes="(max-width: 900px) 80vw, 660px"
                            priority
                        />
                    </div>
                    {item.website_url && (
                        <div className="center">
                            <a
                                className="btn primary"
                                href={item.website_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                مشاهده وب‌سایت زنده
                            </a>
                        </div>
                    )}
                    <div className="case-intro">
                        <div>
                            <span>دستاورد کلیدی</span>
                            <strong>{item.result}</strong>
                        </div>
                        <div>
                            <span>خدمات</span>
                            <strong>استراتژی، UI/UX، توسعه</strong>
                        </div>
                        <div>
                            <span>نوع پروژه</span>
                            <strong>{item.category}</strong>
                        </div>
                    </div>
                    <div className="split case-body">
                        <article>
                            <h2>معرفی پروژه</h2>
                            <p>
                                {item.description ||
                                    'طراحی و توسعه یک تجربه ساده و قابل اعتماد که اطلاعات را شفاف ارائه دهد و کاربران را با کمترین اصطکاک به اقدام اصلی برساند.'}
                            </p>
                        </article>
                        <article>
                            <h2>راهکار وب‌ساز</h2>
                            <p>
                                {examples[project]?.[1] ?? item.result}{' '}
                                <Link className="text-link" href="/services/ecommerce-website">امکانات طراحی سایت فروشگاهی</Link>
                            </p>
                        </article>
                    </div>
                    <div className="case-points">
                        {(
                            item.services || [
                                'شناخت نیاز کسب‌وکار',
                                'طراحی رابط کاربری',
                                'پیاده‌سازی واکنش‌گرا',
                                'بهینه‌سازی تجربه خرید',
                            ]
                        ).map((x, i) => (
                            <div key={x}>
                                <Icon value={`${i + 1}`} />
                                <b>{x}</b>
                            </div>
                        ))}
                    </div>
                    <div className="next-case">
                        <h2>پروژه بعدی شما می‌تواند اینجا باشد.</h2>
                        <Link className="btn primary" href="/contact">
                            شروع یک پروژه جدید
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

function StorefrontCasePage({ item, study }: { item: PortfolioItem; study: StorefrontCaseStudy }) {
    const path = `/portfolio/${item.slug}`;
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                url: absoluteUrl(path),
                name: study.title,
                description: study.description,
                primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(item.cover_url) },
            },
            breadcrumbSchema([
                { name: 'خانه', path: '/' },
                { name: 'نمونه‌کارها', path: '/portfolio' },
                { name: item.title, path },
            ]),
        ],
    };

    return (
        <>
            <Header />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
            <main className="studio-subpage">
                <header className="subpage-hero article-hero">
                    <div className="container article-column">
                        <nav className="article-breadcrumb" aria-label="مسیر صفحه">
                            <Link href="/">خانه</Link><span aria-hidden="true">/</span>
                            <Link href="/portfolio">نمونه‌کارها</Link>
                        </nav>
                        <h1>{study.title}</h1>
                        <p className="subpage-lead">{study.description}</p>
                    </div>
                </header>
                <article className="container article-column article-prose">
                    <figure className="studio-hero-media">
                        <ProjectPreview item={item} sizes="(max-width: 760px) 85vw, 680px" priority />
                        <figcaption>
                            <span>{item.title} در موبایل و دسکتاپ</span>
                            <a href={item.website_url} target="_blank" rel="noreferrer">
                                مشاهدهٔ سایت <span aria-hidden="true">↗</span>
                            </a>
                        </figcaption>
                    </figure>
                    {study.sections.map(({ title, text }) => (
                        <section className="case-note" key={title}>
                            <h2>{title}</h2>
                            <p>{text}</p>
                        </section>
                    ))}
                    <aside className="article-cta">
                        <h2>{study.corporate ? 'برای شرکت شما چه سایتی مناسب است؟' : 'برای فروشگاه اینترنتی خودتان برنامه‌ریزی کنید'}</h2>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href={study.corporate ? '/services/corporate-website' : '/services/ecommerce-website'}>
                                {study.corporate ? 'امکانات طراحی سایت شرکتی' : 'امکانات طراحی فروشگاه اینترنتی'}
                            </Link>
                            <Link className="studio-button studio-button-outline" href="/pricing">هزینه و تعرفه طراحی سایت</Link>
                        </div>
                    </aside>
                </article>
            </main>
            <Footer />
        </>
    );
}
