import Link from 'next/link';
import { ContactCall, Footer, Header } from './components';
import { faqs, portfolio, services } from './data';
import { getCollection } from '../lib/api';
import { siteName, telegramUrl } from '../lib/brand';
import { absoluteUrl, defaultDescription, jsonLd, logoSchema, organizationId, serviceAreas, websiteId } from '../lib/seo';
import { editorialPosts } from './blog/editorial-posts';
import { ProjectCard, ProjectPreview } from './portfolio/project-card';
import { storefronts } from './portfolio/storefronts';

const serviceRoutes: Record<string, string> = {
    shop: 'ecommerce-website',
    company: 'corporate-website',
    custom: 'custom-website',
    wordpress: 'wordpress',
    uiux: 'ui-ux',
    seo: 'seo',
};

const serviceIcons: Record<string, string> = {
    shop: '▦',
    company: '▤',
    custom: '⌘',
    wordpress: 'W',
    uiux: '◈',
    seo: '⌁',
};

const projectSteps = [
    { title: 'شناخت و برآورد', text: 'نیازهای سایت را بررسی می‌کنم و پیشنهاد مکتوب شامل امکانات، زمان و هزینه را می‌فرستم.' },
    { title: 'طراحی و توسعه', text: 'طرح اولیه را آنلاین می‌بینید و نظر می‌دهید. پس از تأیید شما پیاده‌سازی را شروع می‌کنم.' },
    { title: 'انتشار و تحویل', text: 'سایت را روی دامنهٔ شما منتشر می‌کنم و کار با پنل مدیریت را آنلاین آموزش می‌دهم.' },
];

const heroProject = storefronts.find((project) => project.slug === 'goliranin') ?? storefronts[0];
const featuredProjects = ['mehmandoost-office', 'babystyle-store', 'dibakalaa'].flatMap((slug) =>
    storefronts.filter((project) => project.slug === slug),
);

export default async function Home() {
    const [liveServices, liveFaqs] = await Promise.all([
        getCollection('services', services),
        getCollection('faqs', faqs),
    ]);
    const visibleServices = Object.keys(serviceRoutes).flatMap((slug) =>
        liveServices.filter((service) => service.slug === slug),
    );
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': organizationId,
                name: siteName,
                url: absoluteUrl('/'),
                logo: logoSchema,
                areaServed: serviceAreas,
                description: defaultDescription,
                contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'customer support',
                    availableLanguage: 'fa',
                    url: telegramUrl,
                },
            },
            {
                '@type': 'WebSite',
                '@id': websiteId,
                name: siteName,
                alternateName: 'Websaz',
                url: absoluteUrl('/'),
                inLanguage: 'fa-IR',
                publisher: { '@id': organizationId },
            },
        ],
    };

    return (
        <>
            <Header />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
            <main className="studio-home">
                <section className="studio-hero">
                    <div className="container studio-hero-grid">
                        <div className="studio-hero-copy">
                            <p className="studio-kicker">طراح مستقل وب‌ساز · همکاری آنلاین</p>
                            <h1>طراحی سایت <em>فروشگاهی و شرکتی</em></h1>
                            <p className="studio-lead">
                                برای فروش محصولات یا معرفی خدماتتان، سایتی روی دامنهٔ خودتان طراحی می‌کنم.
                                پیش از اجرا طرح را تأیید می‌کنید و هنگام تحویل، کار با پنل مدیریت را یاد می‌گیرید.
                            </p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href="/contact">
                                    برآورد رایگان هزینه <span aria-hidden="true">←</span>
                                </Link>
                                <Link className="studio-button studio-button-outline" href="/portfolio">دیدن نمونه‌کارها</Link>
                            </div>
                            <p className="studio-hero-note">پیش از سفارش، <Link className="subpage-link" href="/pricing">قیمت و زمان اجرا</Link> را ببینید.{' '}
                                <a className="subpage-link" href={telegramUrl} target="_blank" rel="noreferrer">گفت‌وگو در تلگرام</a></p>
                        </div>
                        <figure className="studio-hero-media">
                            <ProjectPreview item={heroProject} sizes="(max-width: 760px) 85vw, 46vw" priority />
                            <figcaption>
                                <span>نمونه‌کار <strong>{heroProject.title}</strong></span>
                                <a href={heroProject.website_url} target="_blank" rel="noreferrer">
                                    دیدن سایت <span aria-hidden="true">↗</span>
                                </a>
                            </figcaption>
                        </figure>
                    </div>
                </section>

                <div className="studio-proof">
                    <div className="container studio-proof-grid">
                        <Link href="/portfolio"><strong>{(storefronts.length + portfolio.length).toLocaleString('fa-IR')}</strong><span>نمونه‌کار قابل مشاهده</span><span aria-hidden="true">↖</span></Link>
                        <Link href="/services/ecommerce-website"><strong>طراحی سایت فروشگاهی</strong><span>کاتالوگ محصول و خرید آنلاین</span><span aria-hidden="true">↖</span></Link>
                        <Link href="/services/corporate-website"><strong>طراحی سایت شرکتی</strong><span>معرفی خدمات و دریافت درخواست</span><span aria-hidden="true">↖</span></Link>
                    </div>
                </div>

                <section className="studio-work" aria-labelledby="featured-work-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <div>
                                <p className="studio-kicker">نمونه‌کارهای منتخب</p>
                                <h2 id="featured-work-title">قبل از سفارش، نمونه‌ها را ببینید</h2>
                            </div>
                            <Link className="studio-button studio-button-on-dark" href="/portfolio">
                                همهٔ نمونه‌کارها <span aria-hidden="true">←</span>
                            </Link>
                        </div>
                        <div className="showcase-grid home-work-grid">
                            {featuredProjects.map((item) => (
                                <ProjectCard key={item.slug} item={item} heading="h3" sizes="(max-width: 760px) 85vw, 28vw" />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="studio-section studio-services" aria-labelledby="home-services-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <div>
                                <h2 id="home-services-title">طراحی سایت، متناسب با کاری که انجام می‌دهید</h2>
                            </div>
                            <Link className="studio-text-link" href="/pricing">مشاهدهٔ تعرفه‌ها <span aria-hidden="true">←</span></Link>
                        </div>
                        <div className="studio-service-grid">
                            {visibleServices.map((service) => (
                                <Link key={service.slug} className="studio-service" href={'/services/' + serviceRoutes[service.slug]}>
                                    <span className="studio-service-icon" aria-hidden="true">{serviceIcons[service.slug]}</span>
                                    <h3>{service.title}</h3>
                                    <p>{service.short}</p>
                                    <span className="studio-service-arrow" aria-hidden="true">←</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="studio-section studio-process" aria-labelledby="home-process-title">
                    <div className="container studio-process-grid">
                        <div className="studio-section-heading">
                            <div>
                                <p className="studio-kicker">فرایند همکاری</p>
                                <h2 id="home-process-title">از مشاوره تا راه‌اندازی</h2>
                            </div>
                        </div>
                        <ol className="studio-steps">
                            {projectSteps.map((step, index) => (
                                <li key={step.title}>
                                    <span className="studio-step-number" aria-hidden="true">{(index + 1).toLocaleString('fa-IR')}</span>
                                    <div><h3>{step.title}</h3><p>{step.text}</p></div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="studio-section studio-faq" aria-labelledby="home-faq-title">
                    <div className="container studio-faq-grid">
                        <div className="studio-section-heading">
                            <div>
                                <h2 id="home-faq-title">سؤال‌های متداول</h2>
                                <Link className="studio-text-link" href="/contact">گفت‌وگو با وب‌ساز <span aria-hidden="true">←</span></Link>
                            </div>
                        </div>
                        <div className="studio-faq-list">
                            <details>
                                <summary>سفارش آنلاین سایت چطور پیش می‌رود؟</summary>
                                <p>ابتدا تلفنی یا آنلاین دربارهٔ نیازتان صحبت می‌کنیم. سپس امکانات، هزینه و زمان اجرا را مکتوب می‌فرستم. برای شروع، در{' '}
                                    <Link className="subpage-link" href="/contact">فرم برآورد رایگان</Link> بنویسید چه می‌فروشید یا چه خدمتی ارائه می‌دهید.
                                </p>
                            </details>
                            <details>
                                <summary>سایت فروشگاهی لازم دارم یا سایت شرکتی؟</summary>
                                <p>
                                    اگر مشتری باید رنگ و سایز را انتخاب کند و هزینهٔ ارسال با پیک یا پست را ببیند،{' '}
                                    <Link className="subpage-link" href="/services/ecommerce-website">سایت فروشگاهی</Link> مناسب است.
                                    اگر قیمت به بازدید محل یا مشخصات سفارش بستگی دارد، مثل اجرای تأسیسات، با{' '}
                                    <Link className="subpage-link" href="/services/corporate-website">سایت شرکتی و فرم استعلام قیمت</Link> شروع کنید.
                                </p>
                            </details>
                            <details>
                                <summary>نمونهٔ طراحی سایت برای یک تولیدی دارید؟</summary>
                                <p>
                                    در <Link className="subpage-link" href="/portfolio/mehmandoost-office">پروژهٔ مبلمان اداری مهماندوست</Link> می‌توانید
                                    کاتالوگ محصولات را روی گوشی و دسکتاپ ببینید. اگر تولیدی شما هم سفارش با ابعاد یا رنگ سفارشی می‌پذیرد،
                                    برای برآورد اولیه یک عکس محصول و گزینه‌هایی را که روی قیمت تأثیر دارند بفرستید.
                                </p>
                            </details>
                            {liveFaqs.slice(0, 5).map((faq) => (
                                <details key={faq.q}>
                                    <summary>{faq.q}</summary>
                                    <p>{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="studio-section studio-services" aria-labelledby="home-guides-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <h2 id="home-guides-title">راهنماهای سفارش طراحی سایت</h2>
                            <Link className="studio-text-link" href="/blog">
                                مجلهٔ وب‌ساز <span aria-hidden="true">←</span>
                            </Link>
                        </div>
                        <div className="studio-service-grid">
                            {editorialPosts.map(({ slug, title, excerpt }) => (
                                <Link className="studio-service" href={`/blog/${slug}`} key={slug}>
                                    <h3>{title}</h3>
                                    <p>{excerpt}</p>
                                    <span className="studio-service-arrow" aria-hidden="true">←</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container studio-contact">
                    <div className="studio-contact-panel">
                        <div>
                            <h2>هزینهٔ سایت شما چقدر می‌شود؟</h2>
                            <p>برای برآورد اولیه کافی است بگویید چه می‌فروشید یا چه خدماتی ارائه می‌دهید و مشتری چه کاری باید در سایت انجام دهد.</p>
                        </div>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-light" href="/contact">درخواست مشاورهٔ رایگان <span aria-hidden="true">←</span></Link>
                            <ContactCall className="studio-button studio-button-on-dark" label="تماس تلفنی" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
