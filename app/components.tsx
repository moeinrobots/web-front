'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { logoPath, telegramUrl } from '../lib/brand';
import { quoteLink } from './quote-link';
import { YaldaOffer } from './yalda-offer';

const navigation = [
    ['/', 'صفحه اصلی'],
    ['/services', 'خدمات'],
    ['/portfolio', 'نمونه‌کارها'],
    ['/pricing', 'تعرفه‌ها'],
    ['/about', 'دربارهٔ وب‌ساز'],
    ['/blog', 'وبلاگ'],
    ['/contact', 'تماس با وب‌ساز'],
];

const BrandFavicon = () => (
    <img
        className="brand-favicon"
        src={logoPath}
        width={34}
        height={34}
        alt=""
        aria-hidden="true"
    />
);

export function Icon({ value }: { value: string }) {
    return <span className="icon">{value}</span>;
}
export function ContactCall({
    className = '',
    label = 'تماس برای مشاوره',
}: {
    className?: string;
    label?: string;
}) {
    return (
        <a className={`${className} contact-call`} href="tel:+989157364942">
            {label}
        </a>
    );
}
// Keep the collapsed launcher clear of controls in the bottom-right corner.
function useChatClearance(pathname: string) {
    useEffect(() => {
        if (!window.IntersectionObserver) return;
        const main = document.querySelector('main');
        if (!main) return;
        const area = document.body;
        let observer: IntersectionObserver | undefined;
        function observe() {
            observer?.disconnect();
            const hits = new Set<Element>();
            area.removeAttribute('data-chat-overlap');
            const top = Math.max(0, window.innerHeight - 108);
            const left = Math.max(0, document.documentElement.clientWidth - 108);
            observer = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting) hits.add(entry.target);
                    else hits.delete(entry.target);
                }
                area.toggleAttribute('data-chat-overlap', hits.size > 0);
            }, { rootMargin: `-${top}px 0px 0px -${left}px` });
            main?.querySelectorAll('#project-form,.studio-button,.showcase-actions,.work-preview figcaption,.mkt-contact-method,.goal-choices,.case-viewer fieldset,.plan-jumps')
                .forEach(el => observer?.observe(el));
        }
        observe();
        const gallery = main.querySelector('.studio-gallery-content');
        const changes = new MutationObserver(observe);
        if (gallery) changes.observe(gallery, {childList:true,subtree:true});
        window.addEventListener('resize', observe);
        return () => {
            window.removeEventListener('resize', observe);
            changes.disconnect();
            observer?.disconnect();
            area.removeAttribute('data-chat-overlap');
        };
    }, [pathname]);
}

export function Header() {
    const pathname = usePathname();
    useChatClearance(pathname);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => setMenuOpen(false), [pathname]);
    useEffect(() => {
        if (!menuOpen) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false);
        };
        document.addEventListener('keydown', closeOnEscape);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);
    return (
        <>
        <YaldaOffer pause={menuOpen || pathname === '/contact'} />
        <header className="header site-header">
            <Script id="goftino-loader" strategy="afterInteractive">
                {`
                    (() => {
                        const widgetId = 'k8N3Hy';
                        const widgetUrl = new URL('https://www.goftino.com/widget/' + widgetId);

                        try {
                            const session = localStorage.getItem('goftino_' + widgetId);
                            if (session) widgetUrl.searchParams.set('o', session);
                        } catch {
                            // The widget can still load when browser storage is blocked.
                        }

                        const script = document.createElement('script');
                        script.async = true;
                        script.src = widgetUrl.href;
                        document.head.appendChild(script);
                    })();
                `}
            </Script>
            <div className="container nav site-nav-wrap">
                <Link className="brand site-brand" href="/">
                    <BrandFavicon />
                    <span>
                        وب‌ساز
                    </span>
                </Link>
                <button
                    type="button"
                    className="menu sidebar-open"
                    aria-label="بازکردن منو"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen(true)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <button
                    type="button"
                    className={`sidebar-overlay ${menuOpen ? 'is-open' : ''}`}
                    aria-label="بستن منو"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                />
                <nav
                    id="mobile-navigation"
                    className={`site-nav ${menuOpen ? 'is-open' : ''}`}
                    data-sidebar="sidebar"
                    aria-label="منوی اصلی"
                    onClick={(e) => {
                        if ((e.target as HTMLElement).closest('a'))
                            setMenuOpen(false);
                    }}
                >
                    <div className="sidebar-head" data-sidebar="header">
                        <Link className="brand site-brand" href="/">
                            <BrandFavicon />
                            <span>
                                وب‌ساز
                            </span>
                        </Link>
                        <button
                            type="button"
                            className="sidebar-close"
                            aria-label="بستن منو"
                            onClick={() => setMenuOpen(false)}
                        >
                            ×
                        </button>
                    </div>
                    <div className="nav-links" data-sidebar="menu">
                        {navigation.map(([href, label]) => (
                            <Link
                                key={href}
                                href={href}
                                aria-current={pathname === href ? 'page' : undefined}
                                data-active={pathname === href || pathname.startsWith(href + '/')}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                    <div className="sidebar-foot" data-sidebar="footer">
                        <span>برای شروع پروژه آماده‌اید؟</span>
                        <Link className="btn primary" href={quoteLink(pathname)}>
                            مشاوره رایگان
                        </Link>
                        <ContactCall label="تماس برای مشاوره" />
                        <a
                            href={telegramUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            پیام در تلگرام
                        </a>
                    </div>
                </nav>
                <Link className="btn primary nav-cta" href={quoteLink(pathname)}>
                    برآورد رایگان
                </Link>
            </div>
        </header>
        </>
    );
}
export function Footer() {
    return (
        <footer>
            <div className="container footer-grid">
                <div>
                    <Link className="brand footer-brand" href="/">
                        <BrandFavicon /> وب‌ساز
                    </Link>
                    <p>
                        طراحی و پشتیبانی سایت‌های فروشگاهی و شرکتی برای کسب‌وکارهای سراسر ایران.
                    </p>
                </div>
                <div>
                    <b>خدمات</b>
                    <Link href="/services/ecommerce-website">
                        طراحی فروشگاه اینترنتی
                    </Link>
                    <Link href="/services/corporate-website">
                        طراحی سایت شرکتی
                    </Link>
                    <Link href="/services/custom-website">
                        طراحی سایت اختصاصی
                    </Link>
                    <Link href="/services/seo">سئو و بهینه‌سازی سایت</Link>
                </div>
                <div>
                    <b>دسترسی سریع</b>
                    <Link href="/portfolio">نمونه‌کارها</Link>
                    <Link href="/about">دربارهٔ وب‌ساز</Link>
                    <Link href="/blog">مجله وب‌ساز</Link>
                    <Link href="/contact">تماس با وب‌ساز</Link>
                </div>
                <div>
                    <b>ارتباط مستقیم</b>
                    <ContactCall label="تماس برای مشاوره" />
                    <a
                        href={telegramUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        تلگرام
                    </a>
                    <a href="mailto:info@websaz.site">info@websaz.site</a>
                </div>
            </div>
            <div className="copyright container">
                <span>© ۱۴۰۵ وب‌ساز؛ همه حقوق محفوظ است.</span>
                <span><Link href="/services">خدمات</Link> · <Link href="/pricing">تعرفه‌ها</Link></span>
            </div>
        </footer>
    );
}
export function SectionTitle({
    kicker,
    title,
    text,
    align = 'center',
}: {
    kicker: string;
    title: string;
    text: string;
    align?: 'center' | 'right';
}) {
    return (
        <div className={`section-title ${align}`}>
            <span>{kicker}</span>
            <h2>{title}</h2>
            <p>{text}</p>
        </div>
    );
}
export function Mockup({ compact = false }: { compact?: boolean }) {
    return (
        <div className={`mockup ${compact ? 'compact' : ''}`}>
            <div className="screen">
                <div className="screen-bar">
                    <i />
                    <i />
                    <i />
                </div>
                <div className="screen-body">
                    <div className="mini-nav" />
                    <h3>
                        فروشگاه آنلاین
                        <br />
                        <b>سبک زندگی مدرن</b>
                    </h3>
                    <span />
                    <button>مشاهده محصولات</button>
                    <div className="products">
                        <i />
                        <i />
                        <i />
                    </div>
                </div>
            </div>
            <div className="phone">
                <div />
                <b>خرید آسان</b>
                <i />
                <i />
            </div>
            <span className="badge b1">
                <small>افزایش فروش</small>
            </span>
            <span className="badge b2">
                G<small>رتبه بهتر گوگل</small>
            </span>
        </div>
    );
}
export function PageHero({
    kicker,
    title,
    text,
}: {
    kicker: string;
    title: string;
    text: string;
}) {
    return (
        <section className="page-hero">
            <div className="container">
                <span className="eyebrow">{kicker}</span>
                <h1>{title}</h1>
                <p>{text}</p>
                <div className="crumb">
                    <Link href="/">خانه</Link>
                    <span>•</span>
                    <b>{title}</b>
                </div>
            </div>
        </section>
    );
}
