import Link from 'next/link';
import { Footer, Header } from '../components';
import { ProjectPreview } from '../portfolio/project-card';
import { storefronts } from '../portfolio/storefronts';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
    'درباره طراح وب‌ساز و مراحل همکاری آنلاین',
    'با طراح مستقل وب‌ساز آشنا شوید. مراحل سفارش آنلاین، پیشنهاد مکتوب، تأیید طرح، تحویل و آموزش مدیریت سایت را ببینید.',
    '/about',
);

const project = storefronts.find(({ slug }) => slug === 'mehmandoost-office') ?? storefronts[0];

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
            <main className="studio-subpage">
                <section className="subpage-hero about-hero">
                    <div className="container about-hero-grid">
                        <div>
                            <p className="studio-kicker">درباره وب‌ساز</p>
                            <h1>از طراحی تا تحویل <em>با یک طراح</em></h1>
                            <p className="subpage-lead">
                                من طراح مستقل سایت هستم و کارهایم را با نام وب‌ساز ارائه می‌کنم.
                                از هر جای ایران می‌توانید آنلاین و بدون واسطه با من کار کنید.
                                پیش از شروع، امکانات، هزینه و زمان تحویل را مکتوب دریافت می‌کنید. بعد از تأیید طرح، سایت را پیاده‌سازی می‌کنم و کار با پنل مدیریت را به شما آموزش می‌دهم.
                            </p>
                            <Link className="studio-button studio-button-primary" href="/portfolio">
                                نمونه‌کارهای وب‌ساز <span aria-hidden="true">←</span>
                            </Link>
                        </div>
                        <figure className="studio-hero-media">
                            <ProjectPreview item={project} sizes="(max-width: 760px) 90vw, 45vw" priority />
                            <figcaption>
                                <span>نمونه‌کار <strong>{project.title}</strong></span>
                                <a href={project.website_url} target="_blank" rel="noreferrer">
                                    مشاهده سایت <span aria-hidden="true">↗</span>
                                </a>
                            </figcaption>
                        </figure>
                    </div>
                </section>

                <section className="subpage-section">
                    <div className="container about-process">
                        <div className="subpage-heading">
                            <p className="studio-kicker">مسیر همکاری</p>
                            <h2>از بررسی پروژه تا تحویل سایت</h2>
                            <p>در هر مرحله می‌دانید چه خروجی‌ای دریافت می‌کنید و چه زمانی می‌توانید آن را بررسی کنید.</p>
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
                        <p>درباره مشتری‌ها، خدمات و اولویت‌های پروژه‌تان برایمان بنویسید.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href="/contact">درخواست مشاوره و برآورد</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
