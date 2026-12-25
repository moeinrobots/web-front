import { portfolio } from '../data';
import { storefronts } from '../portfolio/storefronts';
import { storefrontCaseStudies } from '../portfolio/storefront-case-studies';
import { ContactForm } from '../contact-form';
import { ContactCall, Footer, Header } from '../components';
import { pageMetadata } from '../../lib/seo';
import { telegramHandle, telegramUrl } from '../../lib/brand';

export const metadata = pageMetadata(
    'مشاوره رایگان طراحی سایت و برآورد هزینه',
    'نوع کسب‌وکار و امکانات موردنیازتان را بنویسید تا هزینه و زمان طراحی سایت را بررسی کنم. مشاوره مستقیم با طراح از طریق تلفن یا تلگرام انجام می‌شود.',
    '/contact',
);

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className="studio-contact-page">
                <section className="studio-contact-intro">
                    <div className="container">
                        <p className="studio-kicker">مشاورهٔ آنلاین یا تلفنی با طراح مستقل</p>
                        <h1>برآورد رایگان هزینهٔ طراحی سایت</h1>
                        <p>بعد از یک گفت‌وگوی کوتاه، امکانات پیشنهادی، هزینه و زمان اجرا را مکتوب برایتان می‌فرستم.</p>
                        <div className="quick-channels">
                            <ContactCall label="تماس مستقیم با طراح" />
                            <a href={telegramUrl} target="_blank" rel="noreferrer">پیام در تلگرام</a>
                        </div>
                    </div>
                </section>

                <section className="section mkt-contact-section" aria-label="فرم و راه‌های ارتباط">
                    <div className="container mkt-contact-grid">
                        <ContactForm samples={[...storefronts,...portfolio].map(({slug,title,cover_url}) => ({
                            slug, title, image: cover_url, company: !!storefrontCaseStudies[slug]?.corporate,
                        }))} />

                        <aside className="mkt-contact-aside">
                            <div className="mkt-contact-aside-head">
                                <h2>گفت‌وگو با طراح</h2>
                                <p>
                                    اگر قبل از ثبت درخواست سؤالی دارید، تماس بگیرید یا پیام بدهید.
                                </p>
                            </div>

                            <ContactCall
                                className="mkt-contact-method"
                                label="تماس جهت مشاوره"
                            />
                            <a
                                className="mkt-contact-method"
                                href="mailto:info@websaz.site"
                            >
                                <i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h18v14H3z M3 6l9 7 9-7" /></svg></i>
                                <span>
                                    <small>پست الکترونیکی</small>
                                    <b dir="ltr">info@websaz.site</b>
                                </span>
                            </a>
                            <a
                                className="mkt-contact-method"
                                href={telegramUrl}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M2 11 22 3l-4 18-7-6-4 3v-5L18 7 9 14z" /></svg></i>
                                <span>
                                    <small>پیام در تلگرام</small>
                                    <b dir="ltr">@{telegramHandle}</b>
                                </span>
                            </a>
                            <div className="mkt-contact-method">
                                <i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2" /></svg></i>
                                <span>
                                    <small>ساعات پاسخ‌گویی</small>
                                    <b>شنبه تا چهارشنبه، ۹ تا ۱۷</b>
                                </span>
                            </div>

                            <div className="mkt-meeting-note">
                                <b>همکاری آنلاین در سراسر ایران</b>
                                <p>
                                    جلسه‌ها و بررسی طرح آنلاین است و امکان مراجعهٔ حضوری وجود ندارد. آموزش مدیریت سایت را هم آنلاین دریافت می‌کنید.
                                </p>
                            </div>
                        </aside>
                    </div>
                </section>

                <section className="section pale mkt-contact-process">
                    <div className="container">
                        <div className="section-title">
                            <span>پس از ثبت درخواست</span>
                            <h2>ادامه مسیر چگونه است؟</h2>
                        </div>
                        <div className="mkt-process-grid">
                            <article>
                                <span>۱</span>
                                <div>
                                    <h3>بررسی اطلاعات</h3>
                                    <p>
                                        نیازها و توضیحات ثبت‌شده پیش از تماس
                                        اولیه مطالعه می‌شوند.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>۲</span>
                                <div>
                                    <h3>گفت‌وگوی کوتاه</h3>
                                    <p>
                                        در یک تماس کوتاه، هدف پروژه، اولویت‌ها و
                                        محدودیت‌ها را مرور می‌کنیم.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>۳</span>
                                <div>
                                    <h3>پیشنهاد مکتوب</h3>
                                    <p>
                                        محدوده کار، زمان اجرا و برآورد هزینه
                                        به‌صورت روشن ارائه می‌شود.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
