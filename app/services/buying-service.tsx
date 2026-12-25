import { storefrontCaseStudies } from '../portfolio/storefront-case-studies';
import { storefronts } from '../portfolio/storefronts';
import { portfolio } from '../data';
import Link from 'next/link';
import { ProjectCard, ProjectPreview, type PortfolioItem } from '../portfolio/project-card';
import type { BuyingContent } from './buying-content';

type Props = {
    service: string;
    title: string;
    intro: string;
    buying: BuyingContent;
    projects: PortfolioItem[];
};

export function BuyingService({ service, title, intro, buying, projects }: Props) {
    const [preview] = projects;

    return (
        <>
            <header className="subpage-hero about-hero service-hero">
                <div className="container about-hero-grid">
                    <div>
                        <p className="studio-kicker">همکاری آنلاین با طراح مستقل در سراسر ایران</p>
                        <h1>{title}</h1>
                        <p className="subpage-lead">{intro}</p>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href="/contact">
                                برآورد رایگان پروژه <span aria-hidden="true">←</span>
                            </Link>
                            <a className="studio-button studio-button-outline" href="#service-examples">
                                دیدن نمونه‌کارها
                            </a>
                        </div>
                    </div>
                    {preview && (
                        <figure className="studio-hero-media">
                            <ProjectPreview item={preview} sizes="(max-width: 760px) 90vw, 45vw" priority />
                            <figcaption>
                                <span>نمونه‌کار <strong>{preview.title}</strong></span>
                                <a className="studio-text-link" href="#service-cost">هزینه و تعرفه ←</a>
                            </figcaption>
                        </figure>
                    )}
                </div>
            </header>

            <section className="container subpage-section" aria-labelledby="service-features">
                <div className="subpage-heading"><h2 id="service-features">{buying.featuresTitle}</h2></div>
                <div className="pricing-benefits-grid service-feature-grid">
                    {buying.features.map(({ title: feature, text }) => (
                        <article key={feature}><h3>{feature}</h3><p>{text}</p></article>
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
                        <Link className="studio-button studio-button-primary" href="/contact">درخواست مشاوره و برآورد</Link>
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
        </>
    );
}
