import { ContactForm } from '../contact-form';
import { ContactCall, Footer, Header } from '../components';
import { pageMetadata } from '../../lib/seo';
import { telegramHandle, telegramUrl } from '../../lib/brand';

export const metadata = pageMetadata(
    'مشاوره و برآورد هزینه طراحی سایت',
    'برای طراحی فروشگاه اینترنتی یا سایت شرکتی درخواست مشاوره رایگان ثبت کنید یا از طریق تماس و تلگرام با وب‌ساز در ارتباط باشید.',
    '/contact',
);

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className="studio-contact-page">
                <section className="studio-contact-intro">
                    <div className="container">
                        <p className="studio-kicker">برآورد رایگان پروژه</p>
                        <h1>برای سایت‌تان چه برنامه‌ای دارید؟</h1>
                        <p>برای برآورد رایگان، نوع فعالیت و امکانات موردنیازتان را بنویسید. مثلاً «فروشگاه پوشاک با ۵۰ محصول، ارسال با پیک در مشهد و پست به سایر شهرها».</p>
                    </div>
                </section>

                <section className="section mkt-contact-section" aria-label="فرم و راه‌های ارتباط">
                    <div className="container mkt-contact-grid">
                        <ContactForm />

                        <aside className="mkt-contact-aside">
                            <div className="mkt-contact-aside-head">
                                <h2>تماس مستقیم با وب‌ساز</h2>
                                <p>
                                    اگر تماس یا پیام برایتان راحت‌تر است، از این راه‌ها در دسترسیم.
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
                                <i>✉</i>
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
                                <i>➤</i>
                                <span>
                                    <small>پشتیبانی تلگرام</small>
                                    <b dir="ltr">@{telegramHandle}</b>
                                </span>
                            </a>
                            <div className="mkt-contact-method">
                                <i>◷</i>
                                <span>
                                    <small>ساعات پاسخ‌گویی</small>
                                    <b>شنبه تا چهارشنبه، ۹ تا ۱۷</b>
                                </span>
                            </div>

                            <div className="mkt-meeting-note">
                                <b>جلسه آنلاین یا تلفنی</b>
                                <p>
                                    جلسه‌های بررسی پروژه با هماهنگی قبلی،
                                    به‌صورت آنلاین یا تلفنی برگزار می‌شوند.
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
