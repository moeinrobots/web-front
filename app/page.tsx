import { corporateBase, customStoreDuration } from './pricing/terms';
import { QuickGuide } from './pricing/quick-guide';
import Image from 'next/image';
import Link from 'next/link';
import { ContactCall, Footer, Header } from './components';
import { faqs, portfolio, services } from './data';
import { getCollection } from '../lib/api';
import { siteName, telegramUrl } from '../lib/brand';
import { absoluteUrl, defaultDescription, jsonLd, logoSchema, organizationId, serviceAreas, websiteId } from '../lib/seo';
import { editorialPosts } from './blog/editorial-posts';
import { WorkPreview } from './work-preview';
import { ProjectCard } from './portfolio/project-card';
import { storefronts } from './portfolio/storefronts';

import { serviceIcons, serviceRoutes } from './services/icons';

const projectSteps = [
    { title: 'شناخت و برآورد', text: 'از کسب‌وکارتان و هدف سایت می‌گویید و برآورد هزینه و زمان اجرا را دریافت می‌کنید.' },
    { title: 'طراحی و توسعه', text: 'طرح اولیه را آنلاین می‌بینید و نظر می‌دهید. پیاده‌سازی سایت پس از تأیید شما شروع می‌شود.' },
    { title: 'انتشار و تحویل', text: 'سایت روی دامنهٔ شما منتشر می‌شود و در یک جلسهٔ آنلاین، کار با پنل مدیریت را یاد می‌گیرید.' },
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
                            <p className="studio-kicker">وب‌ساز، از طراحی تا پشتیبانی</p>
                            <h1>طراحی سایت <em>فروشگاهی و شرکتی</em></h1>
                            <p className="studio-lead">
                                با وب‌ساز، محصولاتتان را آنلاین بفروشید یا خدماتتان را معرفی کنید و سفارش بگیرید.
                                پیش از سفارش، پیشنهاد مکتوب شامل امکانات سایت، هزینه و زمان تحویل را دریافت می‌کنید.
                            </p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href="/contact#project-form">
                                    برآورد هزینهٔ سایت
                                </Link>
                                <Link className="studio-button studio-button-outline" href="/portfolio">مشاهدهٔ نمونه‌کارها</Link>
                            </div>
                            <p className="studio-hero-note"><Link className="subpage-link" href="#quick-budget">مقایسهٔ تعرفه‌ها</Link><span aria-hidden="true">·</span>{' '}
                                <a className="subpage-link" href={telegramUrl} target="_blank" rel="noreferrer">گفت‌وگو در تلگرام</a></p>
                        </div>
                        <WorkPreview projects={[heroProject, ...featuredProjects]} />
                    </div>
                </section>

                <nav className="site-options" aria-label="انتخاب نوع سایت">
                    <div className="container site-options-inner">
                        <Link href="/services/ecommerce-website">
                            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={serviceIcons.shop} /></svg>
                            <strong>طراحی سایت فروشگاهی</strong>
                            <span>پرداخت آنلاین و مدیریت سفارش‌ها</span>
                            <small>زمان اجرا {customStoreDuration}</small>
                        </Link>
                        <Link href="/services/corporate-website">
                            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={serviceIcons.company} /></svg>
                            <strong>طراحی سایت شرکتی</strong>
                            <span>معرفی خدمات و دریافت استعلام قیمت</span>
                            <small>بستهٔ پایه، {corporateBase.duration}</small>
                        </Link>
                    </div>
                </nav>

                <section className="studio-work" aria-labelledby="featured-work-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <div>
                                <p className="studio-kicker">فروشگاه‌ها و کسب‌وکارها</p>
                                <h2 id="featured-work-title">پروژه‌های وب‌ساز</h2>
                            </div>
                            <Link className="studio-button studio-button-on-dark" href="/portfolio">
                                مشاهدهٔ همهٔ {(storefronts.length + portfolio.length).toLocaleString('fa-IR')} نمونه‌کار
                            </Link>
                        </div>
                        <div className="showcase-grid home-work-grid">
                            {featuredProjects.map((item) => (
                                <ProjectCard key={item.slug} item={item} heading="h3" sizes="(max-width: 760px) 85vw, 28vw" />
                            ))}
                        </div>
                    </div>
                </section>

                <QuickGuide />

                <section className="studio-section studio-services" aria-labelledby="home-services-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <div>
                                <p className="studio-kicker">خدمات وب‌ساز</p>
                                <h2 id="home-services-title">چه سایتی برای شما مناسب است؟</h2>
                            </div>
                            <Link className="studio-text-link" href="/pricing">مشاهدهٔ تعرفه‌ها</Link>
                        </div>
                        <div className="studio-service-grid">
                            {visibleServices.map((service) => (
                                <Link key={service.slug} className="studio-service" href={'/services/' + serviceRoutes[service.slug]}>
                                    <span className="studio-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                                        <path d={serviceIcons[service.slug]} />
                                    </svg></span>
                                    <h3>{service.title}</h3>
                                    <p>{service.short}</p>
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
                            <Link className="studio-text-link" href="/about">دربارهٔ وب‌ساز و روند کار</Link>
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
                                <Link className="studio-text-link" href="/contact#project-form">گفت‌وگو با وب‌ساز</Link>
                            </div>
                        </div>
                        <div className="studio-faq-list">
                            <details>
                                <summary>سفارش آنلاین سایت چطور پیش می‌رود؟</summary>
                                <p>در{' '}
                                    <Link className="subpage-link" href="/contact#project-form">فرم برآورد رایگان</Link> بنویسید چه می‌فروشید یا چه خدمتی ارائه می‌دهید. بعد از یک گفت‌وگوی تلفنی یا آنلاین، پیشنهاد پروژه را دریافت می‌کنید.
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
                            <details>
                                <summary>قبل از شروع، هزینهٔ نهایی مشخص می‌شود؟</summary>
                                <p>بله. بعد از بررسی امکانات، پیشنهاد مکتوب شامل مبلغ، محدودهٔ کار و زمان تحویل را دریافت می‌کنید. دامنه، میزبانی و سرویس‌های جانبی جداگانه محاسبه می‌شوند. <Link className="subpage-link" href="/pricing">مقایسهٔ تعرفه‌ها</Link></p>
                            </details>
                            <details>
                                <summary>بعد از تحویل، چه چیزهایی در اختیار من است؟</summary>
                                <p>پس از تسویه، فایل‌های طراحی و کد پروژه را تحویل می‌گیرید. آموزش کار با پنل مدیریت هم بخشی از تحویل سایت است. پشتیبانی سایت شرکتی پایه ۴۵ روز و پیشرفته سه ماه است. مدت پشتیبانی فروشگاه در پیشنهاد پروژه مشخص می‌شود.</p>
                            </details>
                            {liveFaqs.filter(faq=>!/(هزینه|پشتیبانی|مالکیت)/.test(faq.q)).slice(0, 4).map((faq) => (
                                <details key={faq.q}>
                                    <summary>{faq.q}</summary>
                                    <p>{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="studio-section home-guides" aria-labelledby="home-guides-title">
                    <div className="container">
                        <div className="studio-section-heading">
                            <h2 id="home-guides-title">راهنماهای سفارش طراحی سایت</h2>
                            <Link className="studio-text-link" href="/blog">
                                مجلهٔ وب‌ساز
                            </Link>
                        </div>
                        <div className="guide-grid">
                            {editorialPosts.map(({ slug, title, excerpt }) => (
                                <Link className="guide-card" href={`/blog/${slug}`} key={slug}>
                                    <div className="guide-cover">
                                        <Image src={`/blog/covers/${slug}.webp`} alt="" fill sizes="(max-width: 760px) 94vw, 370px" />
                                    </div>
                                    <h3>{title}</h3>
                                    <p>{excerpt}</p>
                                    <span>مطالعهٔ راهنما</span>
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
                            <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست مشاورهٔ رایگان</Link>
                            <ContactCall className="studio-button studio-button-on-dark" label="تماس تلفنی" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
