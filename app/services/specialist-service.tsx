import Link from 'next/link';
import { servicePages, type ServiceSlug } from './service-data';

const scenarios = {
    'custom-website': {
        title: 'رزرو آنلاین کلاس',
        steps: ['هنرجو ساعت‌های خالی را می‌بیند و یک کلاس انتخاب می‌کند.', 'پس از تأیید رزرو، ظرفیت همان کلاس تغییر می‌کند.', 'مدیر، فهرست شرکت‌کنندگان و لغوها را یک‌جا می‌بیند.'],
        guide: 'website-project-brief', label: 'نمونهٔ شرح پروژه',
        brief: 'یکی از کارهایی را که امروز دستی انجام می‌دهید، از ابتدا تا انتها توضیح دهید.',
    },
    'ui-ux': {
        title: 'خرید لباس با موبایل',
        steps: ['خریدار رنگ را انتخاب می‌کند و سایزهای موجود را می‌بیند.', 'راهنمای اندازه کنار انتخاب سایز باز می‌شود.', 'هزینهٔ ارسال و مبلغ نهایی پیش از پرداخت دیده می‌شود.'],
        guide: 'website-redesign-signs', label: 'نشانه‌های نیاز به بازطراحی',
        brief: 'آدرس سایت یا تصویر صفحه‌ای را که کار با آن دشوار است در نظر بگیرید و مشکل مشتری را توضیح دهید.',
    },
    wordpress: {
        title: 'انتشار یک خدمت تازه',
        steps: ['عنوان، تصویر و توضیح خدمت را وارد می‌کنید.', 'پیش‌نمایش صفحه را در قالب هماهنگ با سایت می‌بینید.', 'صفحه را منتشر می‌کنید و بعداً خودتان متن یا عکس را تغییر می‌دهید.'],
        guide: 'corporate-website-content-plan', label: 'راهنمای آماده‌سازی محتوا',
        brief: 'بگویید چه صفحه‌هایی نیاز دارید و کدام بخش‌ها را خودتان مرتب تغییر می‌دهید.',
    },
    seo: {
        title: 'صفحه‌ای که در گوگل دیده نمی‌شود',
        steps: ['دسترسی گوگل و وضعیت ایندکس صفحه بررسی می‌شود.', 'عنوان، محتوای صفحه و لینک‌های داخلی را با نیاز مشتری مقایسه می‌کنم.', 'پس از اصلاح، تغییر نمایش و کلیک را در سرچ کنسول دنبال می‌کنیم.'],
        guide: 'technical-seo-basics', label: 'راهنمای سئوی فنی',
        brief: 'نشانی سایت و دو محصول یا خدمتی را که می‌خواهید در جست‌وجو پیدا شوند بنویسید.',
    },
};

export function SpecialistService({ slug }: {slug: ServiceSlug}) {
    if (slug === 'corporate-website' || slug === 'ecommerce-website') return null;
    const item = servicePages[slug];
    const example = scenarios[slug];
    const contact = `/contact?project=${slug}#project-form`;
    return (
        <>
            <header className="studio-hero offer-hero">
                <div className="container studio-hero-grid">
                    <div>
                        <p className="studio-kicker">همکاری مستقیم و آنلاین با طراح مستقل</p>
                        <h1>{item.title}</h1>
                        <p className="studio-lead">{item.intro}</p>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href={contact}>درخواست برآورد رایگان</Link>
                            <Link className="studio-button studio-button-outline" href="/portfolio">نمونه‌کارها</Link>
                        </div>
                    </div>
                    <section className="service-example">
                        <span>یک مثال کاربردی</span>
                        <h2>{example.title}</h2>
                        <ol>{example.steps.map((step,i) => <li key={step}><b aria-hidden="true">{(i+1).toLocaleString('fa-IR')}</b>{step}</li>)}</ol>
                    </section>
                </div>
            </header>
            <section className="container subpage-section about-process">
                <div className="subpage-heading">
                    <p className="studio-kicker">پیش از سفارش</p>
                    <h2>این خدمت برای چه کسانی مناسب است؟</h2>
                    <p>{item.audience}</p>
                    <Link className="subpage-link" href={'/blog/'+example.guide}>{example.label} ←</Link>
                </div>
                <div className="service-brief">
                    <h3>چه چیزی تحویل می‌گیرید؟</h3>
                    <ul>{item.deliverables.map(text => <li key={text}>{text}</li>)}</ul>
                    <h3>مزیت‌ها برای کسب‌وکار شما</h3>
                    <ul>{item.benefits.map(text => <li key={text}>{text}</li>)}</ul>
                </div>
            </section>
            <section className="container subpage-cta">
                <div><h2>برای برآورد هزینه چه بنویسم؟</h2><p>{example.brief}</p></div>
                <Link className="studio-button studio-button-light" href={contact}>توضیح پروژه و دریافت برآورد</Link>
            </section>
        </>
    );
}
