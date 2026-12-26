import Link from 'next/link';
import { Footer, Header } from '../components';
import { WorkPreview } from '../work-preview';
import { storefronts } from '../portfolio/storefronts';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
    'دربارهٔ وب‌ساز و مراحل همکاری آنلاین',
    'با شیوهٔ کار وب‌ساز آشنا شوید. مراحل سفارش آنلاین، پیشنهاد مکتوب، تأیید طرح، تحویل و آموزش مدیریت سایت را ببینید.',
    '/about',
);

const projects = storefronts.filter(({ slug }) =>
    ['mehmandoost-office', 'goliranin', 'azaryadak98'].includes(slug)
);

const steps = [
    {
        title: 'شناخت کسب‌وکار',
        text: 'در اولین گفت‌وگو مشخص می‌شود مشتریان شما چه کسانی هستند و در سایت چه کاری انجام می‌دهند.',
    },
    {
        title: 'پیشنهاد مکتوب',
        text: 'قبل از شروع، محدوده کار، زمان‌بندی و هزینه‌ها را برای بررسی دریافت می‌کنید.',
    },
    {
        title: 'طراحی و اجرا',
        text: 'طرح اولیه را می‌بینید و نظر می‌دهید. پس از تأیید شما، پیاده‌سازی و آزمایش سایت شروع می‌شود.',
    },
    {
        title: 'تحویل و آموزش',
        text: 'پس از بررسی نهایی، مدیریت محتوا را یاد می‌گیرید و پشتیبانی مطابق توافق آغاز می‌شود.',
    },
];

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="studio-subpage offer-page designer-page">
                <section className="studio-hero offer-hero">
                    <div className="container studio-hero-grid">
                        <div>
                            <p className="studio-kicker">دربارهٔ وب‌ساز</p>
                            <h1>از اولین گفت‌وگو تا <em>تحویل سایت</em></h1>
                            <p className="studio-lead">
                                وب‌ساز برای فروشگاه‌ها، تولیدی‌ها و کسب‌وکارهای خدماتی سایت طراحی می‌کند. همکاری آنلاین است. پیش از اجرا طرح را می‌بینید و در زمان تحویل یاد می‌گیرید چطور سایتتان را به‌روز کنید.
                            </p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href="/contact#project-form">درخواست مشاوره</Link>
                                <Link className="studio-button studio-button-outline" href="/portfolio">دیدن نمونه‌کارها</Link>
                            </div>
                        </div>
                        <WorkPreview projects={projects} />
                    </div>
                </section>
                <section className="container design-choices subpage-section">
                    <div className="subpage-heading">
                        <h2>مشتری پیش از سفارش چه سؤالی دارد؟</h2>
                    </div>
                    <div className="choice-grid">
                        <Link href="/services/ecommerce-website">
                            <h3>این قطعه به ماشین من می‌خورد؟</h3>
                            <p>در فروشگاه قطعات خودرو، خریدار مدل و سال ساخت خودرو را انتخاب می‌کند. فقط قطعات سازگار را می‌بیند و پیش از خرید، شمارهٔ فنی را با قطعهٔ خودش تطبیق می‌دهد.</p>
                            <span>امکانات سایت فروشگاهی</span>
                        </Link>
                        <Link href="/services/corporate-website">
                            <h3>قبلاً پروژه‌ای شبیه کار من انجام داده‌اید؟</h3>
                            <p>در سایت یک شرکت بازسازی، مشتری کنار توضیح هر خدمت عکس‌های قبل و بعد پروژه‌های مشابه را می‌بیند و از همان صفحه برای ملک خودش برآورد هزینه می‌خواهد.</p>
                            <span>امکانات سایت شرکتی</span>
                        </Link>
                    </div>
                </section>

                <section className="subpage-section">
                    <div className="container about-process">
                        <div className="subpage-heading">
                            <p className="studio-kicker">مسیر همکاری</p>
                            <h2>از بررسی پروژه تا تحویل سایت</h2>
                            <p>اگر سایت فعلی دارید، آدرسش را بفرستید و بگویید مشتری‌ها کجا به مشکل می‌خورند. برای سایت جدید، معرفی یک محصول یا خدمت برای شروع کافی است.</p>
                            <Link className="subpage-link" href="/pricing">تعرفه و امکانات بسته‌ها</Link>
                        </div>
                        <ol className="about-steps">
                            {steps.map(({ title, text }, index) => (
                                <li key={title}>
                                    <span className="studio-step-number" aria-hidden="true">
                                        {(index + 1).toLocaleString('fa-IR')}
                                    </span>
                                    <div><h3>{title}</h3><p>{text}</p></div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="container subpage-cta">
                    <div>
                        <h2>چه سایتی برای کسب‌وکارتان مناسب است؟</h2>
                        <p>بگویید مشتری‌ها امروز چطور از شما خرید می‌کنند و دوست دارید کدام بخش این کار آنلاین شود.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست مشاوره و برآورد</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
