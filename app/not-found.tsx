import Link from 'next/link';
import { Header, Footer } from './components';

export default function NotFound() {
    return (
        <>
            <Header />
            <main className="offer-page missing-page">
                <section className="studio-hero offer-hero">
                    <div className="container">
                        <p aria-hidden="true">۴۰۴</p>
                        <h1>این صفحه پیدا نشد</h1>
                        <p className="studio-lead">ممکن است نشانی تغییر کرده باشد. از اینجا می‌توانید به سایت برگردید.</p>
                        <div className="studio-buttons">
                            <Link className="studio-button studio-button-primary" href="/">صفحهٔ اصلی</Link>
                            <Link className="studio-button studio-button-outline" href="/services">خدمات طراحی سایت</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
