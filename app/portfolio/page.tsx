import Link from 'next/link';
import { Footer, Header } from '../components';
import { portfolio } from '../data';
import { PortfolioList } from './portfolio-list';
import { storefronts } from './storefronts';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
    'نمونه‌کار طراحی سایت و فروشگاه اینترنتی',
    'نمونه‌کارهای واقعی طراحی سایت فروشگاهی وب‌ساز را در نمای موبایل و دسکتاپ ببینید و وب‌سایت هر پروژه را مستقیم باز کنید.',
    '/portfolio',
);

const industries: Record<string,string> = {
    'jamin-carpet': 'خانه و دکوراسیون',
    shikotip: 'پوشاک و سبک زندگی',
    bamshi: 'پوشاک و سبک زندگی',
    'rooznameh-divari': 'کتاب و نوشت‌افزار',
};

export default function PortfolioPage() {
    const projects = [...storefronts, ...portfolio.map(item => ({
        ...item, caseStudy: true, industry: industries[item.slug],
    }))];

    return (
        <>
            <Header />
            <main className="studio-gallery">
                <section className="studio-gallery-intro">
                    <div className="container studio-gallery-heading">
                        <div>
                            <p className="studio-kicker">گالری پروژه‌ها</p>
                            <h1>نمونه‌کارهای طراحی سایت</h1>
                            <p>حوزهٔ کاری‌تان را انتخاب کنید و نسخهٔ موبایل و دسکتاپ هر پروژه را کنار هم ببینید.</p>
                        </div>
                        <Link className="studio-button studio-button-primary" href="/contact#project-form">
                            برآورد رایگان پروژه <span aria-hidden="true">←</span>
                        </Link>
                    </div>
                </section>

                <section className="container studio-gallery-content" aria-label="گالری پروژه‌ها">
                    <PortfolioList items={projects} />
                </section>
            </main>
            <Footer />
        </>
    );
}
