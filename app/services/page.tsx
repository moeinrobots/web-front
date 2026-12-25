import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '../components';
import { pageMetadata } from '../../lib/seo';
import { serviceIcons, serviceRoutes } from './icons';
import { WorkPreview } from '../work-preview';
import { storefronts } from '../portfolio/storefronts';
import { servicePages } from './service-data';
export const metadata: Metadata = pageMetadata(
    'خدمات طراحی سایت',
    'خدمات طراحی سایت وب‌ساز؛ از سایت شرکتی و فروشگاه اینترنتی تا طراحی اختصاصی، UI/UX، وردپرس و سئو.',
    '/services',
);
const goals: Record<string, string> = {
    shop: 'محصولاتم را آنلاین بفروشم',
    company: 'خدماتم را معرفی کنم و استعلام بگیرم',
    custom: 'سفارش یا رزرو را آنلاین مدیریت کنم',
    wordpress: 'محتوای سایتم را خودم به‌روز کنم',
    uiux: 'کار با سایتم را ساده‌تر کنم',
    seo: 'مشتری‌ها از گوگل پیدایم کنند',
};

export default function ServicesPage() {
    return (
        <>
            <Header />
            <main className="studio-subpage offer-page service-hub">
                <header className="studio-hero offer-hero">
                    <div className="container studio-hero-grid">
                        <div>
                            <p className="studio-kicker">همکاری مستقیم و آنلاین با طراح مستقل</p>
                            <h1>خدمات طراحی سایت <em>برای کسب‌وکار شما</em></h1>
                            <p className="studio-lead">می‌خواهید مشتری محصول بخرد، قیمت بگیرد یا وقت رزرو کند؟ از همین هدف شروع می‌کنیم تا مشخص شود کدام امکانات ارزش هزینه کردن دارند.</p>
                            <div className="studio-buttons">
                                <a className="studio-button studio-button-primary" href="#services">انتخاب خدمت</a>
                                <Link className="studio-button studio-button-outline" href="/pricing">مقایسهٔ تعرفه‌ها</Link>
                            </div>
                        </div>
                        <WorkPreview projects={storefronts.filter(item => ['dibakalaa','mehmandoost-office','goliranin'].includes(item.slug))} />
                    </div>
                </header>
                <section id="services" className="container subpage-section">
                    <div className="subpage-heading">
                        <p className="studio-kicker">انتخاب بر اساس هدف</p>
                        <h2>از سایتتان چه انتظاری دارید؟</h2>
                    </div>
                    <div className="service-catalog">
                        {Object.entries(serviceRoutes).map(([key,slug]) => (
                            <Link key={slug} href={`/services/${slug}`}>
                                <svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                                    <path d={serviceIcons[key]} />
                                </svg>
                                <h3>{goals[key]}</h3>
                                <span>{servicePages[slug].title} <b aria-hidden="true">←</b></span>
                            </Link>
                        ))}
                    </div>
                </section>
                <section className="container subpage-cta">
                    <div><h2>بین چند گزینه مردد هستید؟</h2><p>بگویید الان چطور مشتری می‌گیرید تا راه مناسب را با هم بررسی کنیم.</p></div>
                    <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست مشاورهٔ رایگان</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
