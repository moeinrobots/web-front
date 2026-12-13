import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header, PageHero } from '../../components';
import { ProjectCard } from '../../portfolio/project-card';
import { storefronts } from '../../portfolio/storefronts';
import { siteName } from '../../../lib/brand';
import { absoluteUrl, breadcrumbSchema, jsonLd, organizationId, pageMetadata } from '../../../lib/seo';
import { servicePages, type ServiceSlug } from '../service-data';
export function generateStaticParams() {
    return Object.keys(servicePages).map((service) => ({ service }));
}
const related: Record<ServiceSlug, ServiceSlug[]> = {
    'corporate-website': ['ui-ux', 'custom-website', 'seo'],
    'ecommerce-website': ['ui-ux', 'seo', 'custom-website'],
    'custom-website': ['ui-ux', 'corporate-website', 'seo'],
    'ui-ux': ['custom-website', 'corporate-website', 'ecommerce-website'],
    wordpress: ['corporate-website', 'seo'],
    seo: ['corporate-website', 'ecommerce-website'],
};

const buyingQuestions: Partial<Record<ServiceSlug, { question: string; answer: string }[]>> = {
    'ecommerce-website': [
        {
            question: 'هزینه طراحی سایت فروشگاهی به چه چیزهایی بستگی دارد؟',
            answer: 'تعداد و تنوع محصولات، روش ارسال، نوع پرداخت و اتصال به ابزارهای موجود مثل انبار یا حسابداری روی برآورد اثر دارند. اگر این موارد را در فرم بنویسید، برآورد دقیق‌تری می‌گیرید.',
        },
        {
            question: 'برای شروع ساخت فروشگاه اینترنتی چه چیزهایی آماده کنم؟',
            answer: 'چند نمونه محصول با عکس، توضیحات، قیمت و دسته‌بندی آماده کنید. اگر فروش حضوری یا اینترنتی دارید، روش فعلی ثبت سفارش و ارسال را هم توضیح دهید.',
        },
        {
            question: 'بعد از تحویل، خودم می‌توانم قیمت و موجودی را تغییر دهم؟',
            answer: 'مدیریت محصول، قیمت و موجودی از پنل فروشگاه انجام می‌شود. در زمان تحویل، کار با بخش‌های موردنیاز را آموزش می‌دهیم.',
        },
    ],
    'corporate-website': [
        {
            question: 'یک سایت شرکتی برای شروع به چه صفحه‌هایی نیاز دارد؟',
            answer: 'معمولاً صفحه اصلی، معرفی شرکت، صفحات مجزای خدمات و صفحه تماس لازم‌اند. اگر پروژه‌های قابل انتشار دارید، بخش نمونه‌کار کمک می‌کند مشتری تجربه شما را بررسی کند.',
        },
        {
            question: 'هزینه طراحی سایت شرکتی چگونه برآورد می‌شود؟',
            answer: 'تعداد صفحات و خدمات، آمادگی محتوا، زبان‌های موردنیاز و امکاناتی مثل فرم‌های پیشرفته روی قیمت اثر می‌گذارند. تعرفه‌های پایه در صفحه هزینه طراحی سایت در دسترس‌اند.',
        },
    ],
};

const commerceExamples = storefronts.filter(({ slug }) =>
    ['goliranin', 'azaryadak98'].includes(slug),
);

const buyingGuides: Partial<Record<ServiceSlug, { slug: string; label: string }[]>> = {
    'ecommerce-website': [
        { slug: 'online-store-launch-checklist', label: 'چک‌لیست راه‌اندازی فروشگاه اینترنتی' },
        { slug: 'ecommerce-website-cost-factors', label: 'راهنمای هزینه طراحی فروشگاه اینترنتی' },
    ],
    'corporate-website': [
        { slug: 'corporate-website-content-plan', label: 'راهنمای آماده‌کردن محتوای سایت شرکتی' },
        { slug: 'homepage-structure', label: 'ساختار صفحه اصلی یک وب‌سایت حرفه‌ای' },
    ],
};
export async function generateMetadata({
    params,
}: {
    params: Promise<{ service: string }>;
}): Promise<Metadata> {
    const { service } = await params;
    const item = servicePages[service as ServiceSlug];
    return item
        ? pageMetadata(item.title, item.description, `/services/${service}`)
        : { robots: { index: false, follow: false } };
}
export default async function ServicePage({
    params,
}: {
    params: Promise<{ service: string }>;
}) {
    const { service } = await params;
    const slug = service as ServiceSlug;
    const item = servicePages[slug];
    if (!item) notFound();
    const questions = buyingQuestions[slug];
    const guides = buyingGuides[slug];
    const url = absoluteUrl(`/services/${service}`);
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: item.title,
                description: item.description,
                url,
                provider: {
                    '@type': 'Organization',
                    '@id': organizationId,
                    name: siteName,
                    url: absoluteUrl('/'),
                },
            },
            breadcrumbSchema([
                { name: 'خانه', path: '/' },
                { name: 'خدمات', path: '/services' },
                { name: item.title, path: `/services/${slug}` },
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
            <main>
                <nav className="container crumb" aria-label="مسیر صفحه">
                    <Link href="/">خانه</Link>
                    <span>›</span>
                    <Link href="/services">خدمات</Link>
                    <span>›</span>
                    <span aria-current="page">{item.title}</span>
                </nav>
                <PageHero
                    kicker="خدمات وب‌ساز"
                    title={item.title}
                    text={item.intro}
                />
                <section className="section container">
                    <div className="split">
                        <article>
                            <h2>این خدمت برای چه کسب‌وکارهایی مناسب است؟</h2>
                            <p>{item.audience}</p>
                            <h2>خروجی همکاری</h2>
                            <ul>
                                {item.deliverables.map((x) => (
                                    <li key={x}>{x}</li>
                                ))}
                            </ul>
                        </article>
                        <article>
                            <h2>مزیت‌های این راهکار</h2>
                            <ul>
                                {item.benefits.map((x) => (
                                    <li key={x}>{x}</li>
                                ))}
                            </ul>
                            <p>
                                محدوده دقیق، زمان‌بندی و هزینه پس از بررسی
                                نیازهای واقعی پروژه مشخص می‌شود.
                            </p>
                        </article>
                    </div>
                </section>
                {slug === 'ecommerce-website' && (
                    <section className="container studio-section" aria-labelledby="commerce-examples-title">
                        <div className="studio-section-heading">
                            <h2 id="commerce-examples-title">نمونه سایت‌های فروشگاهی اجراشده</h2>
                            <Link className="studio-text-link" href="/portfolio">همه نمونه‌کارها ←</Link>
                        </div>
                        <div className="showcase-grid gallery-grid">
                            {commerceExamples.map((project) => (
                                <ProjectCard key={project.slug} item={project} heading="h3" />
                            ))}
                        </div>
                    </section>
                )}
                {questions && (
                    <section className="studio-section studio-faq" aria-labelledby="service-buying-title">
                        <div className="container studio-faq-grid">
                            <div className="studio-section-heading">
                                <div>
                                    <h2 id="service-buying-title">پیش از سفارش طراحی سایت</h2>
                                    <Link className="studio-text-link" href="/pricing">هزینه و تعرفه طراحی سایت ←</Link>
                                </div>
                            </div>
                            <div className="studio-faq-list">
                                {questions.map(({ question, answer }) => (
                                    <details key={question}>
                                        <summary>{question}</summary>
                                        <p>{answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
                {guides && (
                    <section className="container studio-section" aria-labelledby="service-guides-title">
                        <div className="studio-section-heading">
                            <h2 id="service-guides-title">راهنماهای آماده‌سازی پروژه</h2>
                        </div>
                        <ul className="studio-steps service-guide-links">
                            {guides.map(({ slug: guideSlug, label }) => (
                                <li key={guideSlug}>
                                    <Link className="studio-text-link" href={`/blog/${guideSlug}`}>{label} ←</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
                <section className="section pale">
                    <div className="container">
                        <h2>فرایند اجرای پروژه</h2>
                        <div className="steps">
                            {[
                                'شناخت نیاز و هدف',
                                'طراحی ساختار و رابط',
                                'پیاده‌سازی و آزمون',
                                'تحویل و پشتیبانی',
                            ].map((x, i) => (
                                <div key={x}>
                                    <span>{i + 1}</span>
                                    <b>{x}</b>
                                </div>
                            ))}
                        </div>
                        <div className="actions">
                            <Link className="btn primary" href="/contact">
                                درخواست بررسی پروژه
                            </Link>
                            <Link className="btn secondary" href={item.related}>
                                {item.relatedLabel}
                            </Link>
                        </div>
                        <h2>خدمات مرتبط</h2>
                        <div className="actions">
                            {related[slug].map((key) => (
                                <Link
                                    className="text-link"
                                    href={`/services/${key}`}
                                    key={key}
                                >
                                    {servicePages[key].title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
