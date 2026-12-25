import { WorkPreview } from '../work-preview';
import { corporateBase, customStoreDuration } from '../pricing/terms';
import { storefrontCaseStudies } from '../portfolio/storefront-case-studies';
import { storefronts } from '../portfolio/storefronts';
import { portfolio } from '../data';
import Link from 'next/link';
import { ProjectCard, type PortfolioItem } from '../portfolio/project-card';
import type { BuyingContent } from './buying-content';

type Props = {
    service: string;
    title: string;
    intro: string;
    buying: BuyingContent;
    projects: PortfolioItem[];
};

export function BuyingService({ service, title, intro, buying, projects }: Props) {
    const shop = service === 'ecommerce-website';
    const contact = shop ? '/contact?project=store#project-form' : '/contact?project=company#project-form';
    const action = shop ? 'برآورد رایگان فروشگاه' : 'برآورد رایگان سایت شرکتی';

    return (
        <>
            <header className="studio-hero offer-hero">
                <div className="container studio-hero-grid">
                    <div>
                        <p className="studio-kicker">طراحی اختصاصی با همکاری مستقیم و آنلاین</p>
                        <h1>{title}</h1>
                        <p className="studio-lead">{intro}</p>
                        <dl className="offer-facts">
                            <div><dt>هزینهٔ طراحی</dt><dd>{shop ? 'متناسب با امکانات' : `از ${(corporateBase.price / 1e6).toLocaleString('fa-IR')} میلیون تومان`}</dd></div>
                            <div><dt>زمان اجرا</dt><dd>{shop ? customStoreDuration : corporateBase.duration}</dd></div>
                        </dl>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href={contact}>{action}</Link>
                            <a className="studio-button studio-button-outline" href="#service-examples">دیدن نمونه‌کارها</a>
                        </div>
                        <p className="studio-hero-note"><a className="subpage-link" href="#service-cost">هزینه چطور محاسبه می‌شود؟</a></p>
                    </div>
                    {projects.length > 0 && <WorkPreview projects={projects} />}
                </div>
            </header>

            <section className="container subpage-section" aria-labelledby="service-features">
                <div className="subpage-heading"><h2 id="service-features">{buying.featuresTitle}</h2></div>
                <div className="pricing-benefits-grid service-feature-grid">
                    {buying.features.map(({ title: feature, text }, index) => (
                        <article key={feature}><span className="feature-step" aria-hidden="true">{'۰۱۲۳۴'[index+1]}</span><h3>{feature}</h3><p>{text}</p></article>
                    ))}
                </div>
            </section>

            <section className="container subpage-section service-anchor" id="service-examples" aria-labelledby="service-examples-title">
                <div className="studio-section-heading">
                    <h2 id="service-examples-title">{buying.examplesTitle}</h2>
                    <Link className="studio-text-link" href="/portfolio">همهٔ نمونه‌کارهای طراحی سایت ←</Link>
                </div>
                <div className="showcase-grid gallery-grid">
                    {projects.map((project) => <ProjectCard key={project.slug} item={project} heading="h3" />)}
                </div>
                {service === 'ecommerce-website' && (
                    <nav className="actions" aria-label="نمونه‌کارهای بیشتر فروشگاهی">
                        {[...storefronts.filter(item => item.caseStudy && !buying.projectSlugs.includes(item.slug)
                            && !storefrontCaseStudies[item.slug]?.corporate), ...portfolio].map(({ slug, title }) => (
                            <Link key={slug} className="subpage-link" href={`/portfolio/${slug}`}>{title}</Link>
                        ))}
                    </nav>
                )}
            </section>

            <section className="subpage-section pricing-benefits service-anchor" id="service-cost" aria-labelledby="service-cost-title">
                <div className="container about-process">
                    <div className="subpage-heading">
                        <h2 id="service-cost-title">{buying.budgetTitle}</h2>
                        <p>{buying.budget}</p>
                        <Link className="subpage-link" href="/pricing">مشاهدهٔ تعرفه و مدت اجرا ←</Link>
                    </div>
                    <div className="service-brief">
                        <h3>برای برآورد چه چیزهایی آماده کنید؟</h3>
                        <ul>
                            {buying.brief.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                        <Link className="studio-button studio-button-primary" href={contact}>درخواست مشاوره و برآورد</Link>
                    </div>
                </div>
            </section>

            <section className="subpage-section studio-faq" aria-labelledby="service-buying-title">
                <div className="container studio-faq-grid">
                    <div className="subpage-heading">
                        <h2 id="service-buying-title">سؤال‌های پیش از سفارش</h2>
                        <ul className="service-reading">
                            {buying.guides.map(({ slug, label }) => (
                                <li key={slug}><Link className="subpage-link" href={`/blog/${slug}`}>{label} ←</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div className="studio-faq-list">
                        {buying.questions.map(({ question, answer }) => (
                            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
                        ))}
                    </div>
                </div>
            </section>
            <section className="container subpage-cta">
                <div>
                    <h2>{shop ? 'چه محصولی می‌فروشید؟' : 'کدام خدمات را می‌خواهید معرفی کنید؟'}</h2>
                    <p>{shop ? 'تعداد تقریبی کالاها و روش ارسال را بنویسید تا هزینه و زمان ساخت فروشگاهتان را بررسی کنم.' : 'خدمات اصلی و هدف سایت را بنویسید تا برای تعداد صفحات و بودجهٔ شما پیشنهاد بدهم.'}</p>
                </div>
                <Link className="studio-button studio-button-light" href={contact}>{action}</Link>
            </section>
        </>
    );
}
