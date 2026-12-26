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
                                وب‌ساز برای فروشگاه‌ها و کسب‌وکارهای خدماتی سایت طراحی می‌کند. در هر مرحله، از بررسی نیازها تا تأیید طرح و آموزش مدیریت سایت، می‌توانید آنلاین در جریان کار باشید.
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
                        <p className="studio-kicker">رویکرد وب‌ساز به طراحی</p>
                        <h2>مشتری شما برای چه کاری وارد سایت می‌شود؟</h2>
                    </div>
                    <div className="choice-grid">
                        <Link href="/services/ecommerce-website">
                            <h3>می‌خواهد محصول مناسب را پیدا کند</h3>
                            <p>برای فروشگاه قطعات خودرو، خریدار باید بفهمد قطعه به ماشینش می‌خورد یا نه. به همین دلیل، امکان جست‌وجو بر اساس مدل خودرو و مشاهدهٔ مشخصات فنی قطعه اهمیت دارد.</p>
                            <span>طراحی سایت فروشگاهی</span>
                        </Link>
                        <Link href="/services/corporate-website">
                            <h3>می‌خواهد پیش از تماس به شما اعتماد کند</h3>
                            <p>در سایت یک شرکت خدماتی، کنار توضیح هر خدمت نمونه‌ای از پروژه‌های مرتبط قرار می‌گیرد تا مشتری نتیجهٔ کار را ببیند و از همان صفحه دربارهٔ پروژهٔ خودش سؤال کند.</p>
                            <span>طراحی سایت شرکتی</span>
                        </Link>
                    </div>
                </section>

                <section className="subpage-section">
                    <div className="container about-process">
                        <div className="subpage-heading">
                            <p className="studio-kicker">مسیر همکاری</p>
                            <h2>از بررسی پروژه تا تحویل سایت</h2>
                            <p>پیش از شروع، هزینه و زمان تحویل را مکتوب دریافت می‌کنید. در طول کار هم فرصت دارید طرح را ببینید و نظرتان را بگویید.</p>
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
                        <p>درباره مشتری‌ها، خدمات و اولویت‌های پروژه‌تان بنویسید.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست مشاوره و برآورد</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
