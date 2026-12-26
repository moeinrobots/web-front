import { corporateBase, corporateAdvanced, customStoreDuration } from './terms';
import Link from 'next/link';
import { Footer, Header } from '../components';
import { pageMetadata } from '../../lib/seo';
import { YaldaPrice } from '../yalda-offer';

export const metadata = pageMetadata(
    'هزینه و تعرفه طراحی سایت شرکتی و فروشگاهی',
    'قیمت و زمان طراحی سایت شرکتی را مقایسه کنید و ببینید چه امکاناتی روی هزینهٔ ساخت فروشگاه اینترنتی اثر می‌گذارد.',
    '/pricing',
);

const plans = [
    {
        name: 'سایت شرکتی پایه',
        key: 'base', short: 'شرکتی پایه', action: 'برآورد سایت پایه',
        audience: 'برای معرفی کسب‌وکار، خدمات و راه‌های تماس',
        price: corporateBase.price,
        time: `زمان اجرا: ${corporateBase.duration}`,
        features: [
            'طراحی تا ۵ صفحه اصلی بر پایه هویت بصری برند',
            'نسخه واکنش‌گرا برای موبایل، تبلت و دسکتاپ',
            'پنل مدیریت محتوا و آموزش کار با آن',
            'بهینه‌سازی فنی اولیه برای موتورهای جست‌وجو',
            '۴۵ روز پشتیبانی پس از تحویل',
        ],
    },
    {
        name: 'سایت شرکتی پیشرفته',
        key: 'advanced', short: 'شرکتی پیشرفته', action: 'برآورد سایت پیشرفته',
        audience: 'برای معرفی چند خدمت، انتشار مقاله و دریافت استعلام',
        price: corporateAdvanced.price,
        time: `زمان اجرا: ${corporateAdvanced.duration}`,
        popular: true,
        features: [
            'طراحی رابط اختصاصی تا ۱۰ صفحه',
            'تحلیل ساختار محتوا و مسیرهای اصلی کاربر',
            'بخش وبلاگ، خدمات، نمونه‌کار و فرم‌های پیشرفته',
            'اتصال سرویس‌های پایه مانند پیامک و آمار بازدید',
            'سه ماه پشتیبانی پس از تحویل',
        ],
    },
    {
        name: 'فروشگاه اینترنتی',
        key: 'store', short: 'فروشگاهی', action: 'برآورد فروشگاه',
        audience: 'برای مدیریت کالا، پرداخت و پیگیری سفارش‌ها',
        price: undefined,
        time: `زمان اجرا: ${customStoreDuration}`,
        features: [
            'دسته‌بندی محصولات و تنظیم مراحل سفارش',
            'طراحی صفحهٔ محصول، سبد خرید و پرداخت',
            'حساب کاربری، پرداخت و اتصال به سرویس‌های موردنیاز',
            'تست امنیت، پرداخت و تغییر موجودی پس از ثبت سفارش',
            'تعیین مدت و شرایط پشتیبانی در پیشنهاد پروژه',
        ],
    },
];

const shared = [
    [
        'تحویل فایل‌ها و کد سایت',
        'پس از تسویه، فایل‌های طراحی و کد سایت را تحویل می‌گیرید.',
    ],
    ['تحویل مرحله‌ای', 'پیش از شروع برنامه‌نویسی، طرح صفحات را می‌بینید و تغییرات مدنظرتان را مطرح می‌کنید.'],
    [
        'بررسی پیش از انتشار',
        'پیش از انتشار، منوها، فرم‌ها و نمایش صفحات روی گوشی و دسکتاپ بررسی می‌شوند.',
    ],
    [
        'آموزش مدیریت',
        'هنگام تحویل یاد می‌گیرید متن و عکس‌ها را تغییر دهید و اطلاعات سایت را به‌روز کنید.',
    ],
];

const pricingFaqs = [
    [
        'قیمت پایه چه زمانی قطعی می‌شود؟',
        'بعد از بررسی تعداد صفحات، امکانات و وضعیت محتوا، محدوده کار، زمان‌بندی و مبلغ در پیشنهاد مکتوب مشخص می‌شود.',
    ],
    [
        'هزینه دامنه و میزبانی چگونه حساب می‌شود؟',
        'دامنه، میزبانی، پیامک، درگاه پرداخت و سایر سرویس‌های شخص ثالث جداگانه محاسبه می‌شوند.',
    ],
    [
        'بعد از تحویل، چه مدت پشتیبانی دریافت می‌کنم؟',
        'پشتیبانی سایت شرکتی پایه ۴۵ روز و سایت شرکتی پیشرفته سه ماه است. دوره پشتیبانی فروشگاه اینترنتی در پیشنهاد پروژه مشخص می‌شود.',
    ],
];

export default function PricingPage() {
    return (
        <>
            <Header />
            <main className="studio-subpage pricing-page">
                <header className="subpage-hero pricing-hero">
                    <div className="container">
                        <h1>هزینه طراحی سایت شرکتی و فروشگاهی</h1>
                        <p className="subpage-lead">
                            هزینه و زمان اجرا را مقایسه کنید. پیش از شروع، جزئیات کار و مبلغ نهایی را در یک پیشنهاد مکتوب دریافت می‌کنید.
                        </p>
                        <nav className="plan-jumps" aria-label="انتخاب بسته">
                            {plans.map(plan => <a key={plan.key} href={'#'+plan.key}>{plan.short}</a>)}
                        </nav>
                    </div>
                </header>

                <section className="container pricing-content" aria-labelledby="plan-heading">
                    <h2 className="sr-only" id="plan-heading">مقایسه بسته‌های طراحی سایت</h2>
                    <div className="pricing-plan-grid">
                        {plans.map((plan) => (
                            <article id={plan.key} className={plan.popular ? 'pricing-card pricing-featured' : 'pricing-card'} key={plan.name}>
                                <header>
                                    <h3>{plan.name}</h3>
                                    <p>{plan.audience}</p>
                                </header>
                                <div className="pricing-amount">
                                    <YaldaPrice price={plan.price} />
                                    <p>{plan.time}</p>
                                </div>
                                <Link
                                    className={`studio-button ${plan.popular ? 'studio-button-primary' : 'studio-button-outline'}`}
                                    href={`/contact?project=${plan.key}#project-form`}
                                    aria-label={`درخواست برآورد برای ${plan.name}`}
                                >
                                    {plan.action}
                                </Link>
                                <ul>
                                    {plan.features.map((feature) => (
                                        <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                    <p className="pricing-note">
                        هزینه دامنه، میزبانی و خدمات جانبی مانند پیامک و درگاه جداگانه محاسبه می‌شود.
                        {' '}<Link className="studio-text-link" href="/services/custom-website">طراحی محصول اختصاصی</Link>
                    </p>
                </section>

                <section className="container subpage-section pricing-benefits-grid pricing-scope" aria-label="عوامل مؤثر بر هزینه طراحی سایت">
                    <article>
                        <h2>هزینه طراحی سایت شرکتی</h2>
                        <p>
                            تعداد صفحات خدمات، زبان‌های سایت و آمادگی متن و تصویر روی برآورد اثر می‌گذارند.
                            اگر به فرم‌های اختصاصی یا اتصال به ابزارهای فعلی‌تان نیاز دارید، آن‌ها را در درخواست برآورد ذکر کنید.
                        </p>
                        <Link className="subpage-link" href="/services/corporate-website">امکانات طراحی سایت شرکتی</Link>
                            <Link className="subpage-link pricing-guide-link" href="/blog/corporate-website-design-cost">
                                مثال‌های برآورد هزینهٔ سایت شرکتی
                            </Link>
                    </article>
                    <article>
                        <h2>هزینه طراحی سایت فروشگاهی</h2>
                        <p>
                            شیوهٔ دسته‌بندی و مدیریت موجودی، روش‌های پرداخت و ارسال و انتقال اطلاعات از سایت قبلی در قیمت اثر دارند.
                            برای شروع برآورد، تعداد تقریبی کالاها و روش فعلی ثبت سفارش را مشخص کنید.
                        </p>
                        <Link className="subpage-link" href="/services/ecommerce-website">امکانات طراحی فروشگاه اینترنتی</Link>
                            <Link className="subpage-link pricing-guide-link" href="/blog/ecommerce-website-development-timeline">
                                برنامهٔ نمونهٔ ساخت فروشگاه اینترنتی
                            </Link>
                    </article>
                </section>

                <section className="subpage-section pricing-benefits">
                    <div className="container">
                        <div className="subpage-heading"><h2>در هر پروژه چه دریافت می‌کنید؟</h2></div>
                        <div className="pricing-benefits-grid">
                            {shared.map(([title, text]) => (
                                <article key={title}><h3>{title}</h3><p>{text}</p></article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="subpage-section">
                    <div className="container pricing-questions">
                        <div className="subpage-heading">
                            <h2>سؤال‌های متداول درباره هزینه</h2>
                            <Link className="subpage-link" href="/blog/ecommerce-website-cost-factors">
                                راهنمای برآورد هزینه فروشگاه
                            </Link>
                        </div>
                        <div className="studio-faq-list">
                            {pricingFaqs.map(([question, answer]) => (
                                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container subpage-cta">
                    <div>
                        <h2>هزینهٔ سایت شما چقدر می‌شود؟</h2>
                        <p>اگر بین دو بسته مردد هستید، در تماس اولیه دربارهٔ تفاوت امکانات و هزینهٔ آن‌ها بپرسید.</p>
                    </div>
                    <Link className="studio-button studio-button-light" href="/contact#project-form">درخواست برآورد رایگان</Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
