import Link from 'next/link';
import { Footer, Header } from '../components';
import { WorkPreview } from '../work-preview';
import { storefronts } from '../portfolio/storefronts';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
    'درباره طراح وب‌ساز و مراحل همکاری آنلاین',
    'با طراح مستقل وب‌ساز آشنا شوید. مراحل سفارش آنلاین، پیشنهاد مکتوب، تأیید طرح، تحویل و آموزش مدیریت سایت را ببینید.',
    '/about',
);

const projects = storefronts.filter(({ slug }) =>
    ['mehmandoost-office', 'goliranin', 'azaryadak98'].includes(slug)
);

const steps = [
    {
        title: 'شناخت کسب‌وکار',
        text: 'مخاطبان، فرایندهای فعلی و اقدام‌هایی را که مشتری باید در سایت انجام دهد مشخص می‌کنیم.',
    },
    {
        title: 'پیشنهاد مکتوب',
        text: 'قبل از شروع، محدوده کار، زمان‌بندی و هزینه‌ها را برای بررسی دریافت می‌کنید.',
    },
    {
        title: 'طراحی و اجرا',
        text: 'طرح اولیه و مسیرهای اصلی را مرور می‌کنیم. بعد از دریافت بازخورد، توسعه و آزمایش را پیش می‌برم.',
    },
    {
        title: 'تحویل و آموزش',
        text: 'پس از بررسی نهایی، نحوه مدیریت محتوا را آموزش می‌دهم و پشتیبانی مطابق توافق آغاز می‌شود.',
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
                            <p className="studio-kicker">دربارهٔ طراح وب‌ساز</p>
                            <h1>از اولین گفت‌وگو تا تحویل سایت، <em>مستقیم با من</em></h1>
                            <p className="studio-lead">
                                من طراح مستقل وب‌سازم. خودم نیازهای کسب‌وکارتان را بررسی می‌کنم، سایت را می‌سازم و کار با آن را به شما آموزش می‌دهم. همهٔ مراحل همکاری آنلاین است.
                            </p>
                            <div className="studio-buttons">
                                <Link className="studio-button studio-button-primary" href="/contact#project-form">گفت‌وگو با من</Link>
                                <Link className="studio-button studio-button-outline" href="/portfolio">دیدن نمونه‌کارها</Link>
                            </div>
                        </div>
                        <WorkPreview projects={projects} />
                    </div>
                </section>
                <section className="container design-choices subpage-section">
                    <div className="subpage-heading">
                        <p className="studio-kicker">نگاه من به طراحی</p>
                        <h2>مشتری شما برای چه کاری وارد سایت می‌شود؟</h2>
                    </div>
                    <div className="choice-grid">
                        <Link href="/services/ecommerce-website">
                            <h3>می‌خواهد محصول مناسب را پیدا کند</h3>
                            <p>برای فروشگاه قطعات خودرو، خریدار باید بفهمد قطعه به ماشینش می‌خورد یا نه. برای همین ابتدا مدل خودرو، مشخصات فنی و مسیر رسیدن به محصول را بررسی می‌کنم.</p>
                            <span>طراحی سایت فروشگاهی ←</span>
                        </Link>
                        <Link href="/services/corporate-website">
                            <h3>می‌خواهد پیش از تماس به شما اعتماد کند</h3>
                            <p>برای یک شرکت خدماتی، کنار توضیح هر خدمت یک پروژهٔ مرتبط نشان می‌دهم تا مشتری نتیجهٔ کار را ببیند و از همان صفحه دربارهٔ پروژهٔ خودش سؤال کند.</p>
                            <span>طراحی سایت شرکتی ←</span>
                        </Link>
                    </div>
                </section>

                <section className="subpage-section">
                    <div className="container about-process">
                        <div className="subpage-heading">
                            <p className="studio-kicker">مسیر همکاری</p>
                            <h2>از بررسی پروژه تا تحویل سایت</h2>
                            <p>پیش از شروع، هزینه و زمان تحویل را مکتوب می‌کنم. در طول کار هم فرصت دارید طرح را ببینید و نظرتان را بگویید.</p>
                            <Link className="subpage-link" href="/pricing">تعرفه و امکانات بسته‌ها ←</Link>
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
                        <p>درباره مشتری‌ها، خدمات و اولویت‌های پروژه‌تان برایم بنویسید.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست مشاوره و برآورد</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
