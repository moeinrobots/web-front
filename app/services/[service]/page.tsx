import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '../../components';
import { storefronts } from '../../portfolio/storefronts';
import { siteName } from '../../../lib/brand';
import { absoluteUrl, breadcrumbSchema, jsonLd, organizationId, pageMetadata, serviceAreas } from '../../../lib/seo';
import { servicePages, type ServiceSlug } from '../service-data';
import { buyingContent } from '../buying-content';
import { SpecialistService } from '../specialist-service';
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

const searchTitles: Partial<Record<ServiceSlug, string>> = {
    wordpress: 'طراحی سایت وردپرس | امکانات و مدیریت محتوا',
    seo: 'خدمات سئو سایت | بررسی فنی و بهینه‌سازی صفحات',
    'custom-website': 'طراحی سایت اختصاصی | پنل سفارش و رزرو آنلاین',
    'ui-ux': 'طراحی رابط کاربری سایت و بازطراحی UI/UX',
};

export async function generateMetadata({
    params,
}: {
    params: Promise<{ service: string }>;
}): Promise<Metadata> {
    const { service } = await params;
    const slug = service as ServiceSlug;
    const item = servicePages[slug];
    if (!Object.hasOwn(servicePages, slug)) return { robots: { index: false, follow: false } };

    const buying = buyingContent[slug];
    const project = storefronts.find(({ slug }) => slug === buying?.projectSlugs[0]);
    return pageMetadata(
        buying?.searchTitle ?? searchTitles[slug] ?? item.title,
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
    if (!Object.hasOwn(servicePages, slug)) notFound();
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
                description: buying?.searchDescription ?? item.description,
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
            <main className="studio-subpage offer-page">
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
                    <SpecialistService slug={slug} />
                )}
                <section className="section pale">
                    <div className="container">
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
