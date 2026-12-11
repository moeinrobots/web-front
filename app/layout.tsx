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
import { logoPath, logoSize, siteName } from '../lib/brand';
import { defaultDescription, homeTitle, pageMetadata, siteUrl } from '../lib/seo';

export const metadata: Metadata = {
    ...pageMetadata(`${homeTitle} | ${siteName}`, defaultDescription, '/'),
    metadataBase: new URL(siteUrl),
    title: {
        default: `${homeTitle} | ${siteName}`,
        template: `%s | ${siteName}`,
    },
    icons: { icon: { url: logoPath, type: 'image/png', sizes: `${logoSize}x${logoSize}` } },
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
