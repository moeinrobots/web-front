import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '../../components';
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
    return <StorefrontCasePage
        item={{ ...item, slug: project, cover_url: item.cover_url || fallback.cover_url }}
        study={{
            title: projectTitle(project, item.title),
            description: item.result || fallback.result,
            sections: [
                { title: 'معرفی پروژه', text: item.description || fallback.description },
                { title: 'مسیر انتخاب محصول', text: examples[project][1] },
            ],
        }}
        services={item.services || fallback.services}
    />;
}

function StorefrontCasePage({ item, study, services }: {
    item: PortfolioItem; study: StorefrontCaseStudy; services?: string[];
}) {
    const cases = [...storefronts.filter(project => project.caseStudy), ...portfolio];
    const next = cases[(cases.findIndex(project => project.slug === item.slug) + 1) % cases.length];
    const contact = study.corporate ? '/contact?project=company#project-form' : '/contact?project=store#project-form';
    const service = study.corporate ? '/services/corporate-website' : '/services/ecommerce-website';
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
            <main className="studio-subpage offer-page case-page">
                <nav className="container crumb" aria-label="مسیر صفحه">
                    <Link href="/">خانه</Link><span aria-hidden="true">›</span>
                    <Link href="/portfolio">نمونه‌کارها</Link><span aria-hidden="true">›</span>
                    <span aria-current="page">{item.title}</span>
                </nav>
                <header className="studio-hero offer-hero">
                    <div className="container studio-hero-grid">
                        <div>
                            <p className="studio-kicker">{study.corporate ? 'نمونه‌کار شرکتی' : 'نمونه‌کار فروشگاهی'}</p>
                            <h1>{study.title}</h1>
                            <p className="studio-lead">{study.description}</p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href={contact}>برآورد پروژهٔ مشابه</Link>
                                {item.website_url && <a className="studio-button studio-button-outline" href={item.website_url} target="_blank" rel="noreferrer">مشاهدهٔ سایت ↗</a>}
                            </div>
                        </div>
                        <figure className="case-viewer">
                            <div className="work-stage">
                                <ProjectPreview item={item} sizes="(max-width: 860px) 94vw, 48vw" priority />
                            </div>
                            <fieldset>
                                <legend className="sr-only">نمای پروژهٔ {item.title}</legend>
                                <label><input type="radio" name="device" value="both" defaultChecked />هر دو</label>
                                <label><input type="radio" name="device" value="desktop" />دسکتاپ</label>
                                <label><input type="radio" name="device" value="mobile" />موبایل</label>
                            </fieldset>
                        </figure>
                    </div>
                </header>
                <section className="container subpage-section">
                    <div className="subpage-heading">
                        <p className="studio-kicker">نگاهی به جزئیات</p>
                        <h2>طراحی سایت {item.title}</h2>
                    </div>
                    {services && <ul className="case-tags">{services.map(text => <li key={text}>{text}</li>)}</ul>}
                    <div className="case-insights">
                        {study.sections.map(({title,text},index) => (
                            <article key={title}>
                                <span className="feature-step" aria-hidden="true">{(index+1).toLocaleString('fa-IR')}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                    <div className="actions">
                        <Link className="subpage-link" href={service}>{study.corporate ? 'امکانات طراحی سایت شرکتی' : 'امکانات طراحی سایت فروشگاهی'} ←</Link>
                        <Link className="subpage-link" href="/pricing">هزینه و تعرفهٔ طراحی سایت ←</Link>
                    </div>
                </section>
                <section className="container subpage-cta">
                    <div>
                        <h2>کدام بخش این پروژه را برای سایتتان می‌خواهید؟</h2>
                        <p>نام {item.title} و امکانات مدنظرتان را بنویسید تا زمان و هزینهٔ اجرا را بررسی کنم.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href={contact}>درخواست برآورد رایگان</Link>
                </section>
                <nav className="container case-nav" aria-label="مرور نمونه‌کارها">
                    <Link href="/portfolio">همهٔ نمونه‌کارها</Link>
                    <Link href={'/portfolio/'+next.slug}>پروژهٔ بعدی، {next.title} ←</Link>
                </nav>
            </main>
            <Footer />
        </>
    );
}
