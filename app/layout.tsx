import type { Metadata } from 'next';
import './globals.css';
import './fonts.css';
import './header.css';
import './home-polish.css';
import './hero-refresh.css';
import './case.css';
import './marketing-pages.css';
import './content-pages.css';
import './portfolio-images.css';
import './studio.css';
import './admin.css';
import { absoluteUrl, defaultDescription, siteName } from '../lib/seo';
export const metadata: Metadata = {
    metadataBase: new URL(
        `${process.env.NEXT_PUBLIC_SITE_URL || 'https://websaz.site'}/`,
    ),
    title: {
        default: 'طراحی سایت حرفه‌ای برای رشد کسب‌وکار | وب‌ساز',
        template: '%s | وب‌ساز',
    },
    description: defaultDescription,
    alternates: { canonical: absoluteUrl('/') },
    robots: { index: true, follow: true },
    icons: { icon: '/favicon.svg' },
    openGraph: {
        siteName,
        title: 'طراحی سایت حرفه‌ای برای رشد کسب‌وکار | وب‌ساز',
        description: defaultDescription,
        url: absoluteUrl('/'),
        images: [
            {
                url: absoluteUrl('/og.png'),
                width: 1672,
                height: 941,
                alt: 'وب‌ساز؛ طراحی سایت حرفه‌ای',
            },
        ],
        locale: 'fa_IR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'طراحی سایت حرفه‌ای برای رشد کسب‌وکار | وب‌ساز',
        description: defaultDescription,
        images: [absoluteUrl('/og.png')],
    },
};
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fa" dir="rtl">
            <body>{children}</body>
        </html>
    );
}
