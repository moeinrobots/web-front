import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header, PageHero } from '../../components';
import { storefronts } from '../../portfolio/storefronts';
import { siteName } from '../../../lib/brand';
import { absoluteUrl, breadcrumbSchema, jsonLd, organizationId, pageMetadata, serviceAreas } from '../../../lib/seo';
import { servicePages, type ServiceSlug } from '../service-data';
import { buyingContent } from '../buying-content';
import { BuyingService } from '../buying-service';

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

export async function generateMetadata({
    params,
}: {
    params: Promise<{ service: string }>;
}): Promise<Metadata> {
    const { service } = await params;
    const slug = service as ServiceSlug;
    const item = servicePages[slug];
    if (!item) return { robots: { index: false, follow: false } };

    const buying = buyingContent[slug];
    const project = storefronts.find(({ slug }) => slug === buying?.projectSlugs[0]);
    return pageMetadata(
        buying?.searchTitle ?? item.title,
        buying?.searchDescription ?? item.description,
        `/services/${slug}`,
        project?.cover_url,
    );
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
    const buying = buyingContent[slug];
    const projects = buying ? storefronts.filter(({ slug }) => buying.projectSlugs.includes(slug)) : [];
    const url = absoluteUrl(`/services/${service}`);
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                areaServed: serviceAreas,
                name: item.title,
                description: item.description,
                image: projects[0] ? absoluteUrl(projects[0].cover_url) : undefined,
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
            <main className={buying ? 'studio-subpage offer-page' : undefined}>
                <nav className="container crumb" aria-label="مسیر صفحه">
                    <Link href="/">خانه</Link>
                    <span>›</span>
                    <Link href="/services">خدمات</Link>
                    <span>›</span>
                    <span aria-current="page">{item.title}</span>
                </nav>
                {buying ? (
                    <BuyingService service={slug} title={item.title} intro={item.intro} buying={buying} projects={projects} />
                ) : (
                    <>
                        <PageHero kicker="خدمات وب‌ساز" title={item.title} text={item.intro} />
                        <section className="section container">
                            <div className="split">
                                <article>
                                    <h2>این خدمت برای چه کسب‌وکارهایی مناسب است؟</h2>
                                    <p>{item.audience}</p>
                                    <h2>خروجی همکاری</h2>
                                    <ul>
                                        {item.deliverables.map((feature) => <li key={feature}>{feature}</li>)}
                                    </ul>
                                </article>
                                <article>
                                    <h2>مزیت‌های این راهکار</h2>
                                    <ul>
                                        {item.benefits.map((feature) => <li key={feature}>{feature}</li>)}
                                    </ul>
                                    <p>محدوده دقیق، زمان‌بندی و هزینه پس از بررسی نیازهای پروژه مشخص می‌شود.</p>
                                </article>
                            </div>
                        </section>
                    </>
                )}
                <section className="section pale">
                    <div className="container">
                        {!buying && (
                            <>
                                <h2>فرایند اجرای پروژه</h2>
                                <div className="steps">
                                    {[
                                        'شناخت نیاز و هدف',
                                        'طراحی ساختار و رابط',
                                        'پیاده‌سازی و آزمون',
                                        'تحویل و پشتیبانی',
                                    ].map((step, index) => (
                                        <div key={step}>
                                            <span>{index + 1}</span>
                                            <b>{step}</b>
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
                            </>
                        )}
                        {slug === 'seo' && <Link className="text-link" href="/blog/technical-seo-basics">راهنمای سئوی فنی سایت</Link>}
                        {slug === 'ui-ux' && <Link className="text-link" href="/blog/website-redesign-signs">چه زمانی به بازطراحی سایت نیاز داریم؟</Link>}
                        {slug === 'custom-website' && <Link className="text-link" href="/blog/website-project-brief">برای برآورد پروژه چه اطلاعاتی آماده کنیم؟</Link>}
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
