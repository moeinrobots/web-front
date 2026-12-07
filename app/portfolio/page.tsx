import Link from 'next/link';
import { Footer, Header } from '../components';
import { portfolio } from '../data';
import { PortfolioList } from './portfolio-list';
import { storefronts } from './storefronts';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
    'نمونه‌کارها',
    'نمونه‌کارهای طراحی و توسعهٔ وب‌ساز با پیش‌نمایش واقعی دسکتاپ و موبایل و لینک وب‌سایت هر پروژه.',
    '/portfolio',
);

export default function PortfolioPage() {
    const projects = [...storefronts, ...portfolio.map((item) => ({ ...item, caseStudy: true }))];

    return (
        <>
            <Header />
            <main className="studio-gallery">
                <section className="studio-gallery-intro">
                    <div className="container studio-gallery-heading">
                        <div>
                            <p className="studio-kicker">طراحی و توسعهٔ وب</p>
                            <h1>نمونه‌کارهای وب‌ساز</h1>
                            <p>هر پروژه را در نمای دسکتاپ و موبایل ببینید و وب‌سایت آن را باز کنید.</p>
                        </div>
                        <Link className="studio-button studio-button-primary" href="/contact">
                            دربارهٔ پروژه‌تان صحبت کنیم <span aria-hidden="true">←</span>
                        </Link>
                    </div>
                </section>

                <section className="container studio-gallery-content" aria-label="گالری پروژه‌ها">
                    <div className="studio-gallery-count">
                        <span>{projects.length.toLocaleString('fa-IR')} پروژه</span>
                        <span>نمای دسکتاپ و موبایل</span>
                    </div>
                    <PortfolioList items={projects} />
                </section>
            </main>
            <Footer />
        </>
    );
}
