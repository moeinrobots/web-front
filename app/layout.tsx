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
import './showroom.css';
import './details.css';
import './offers.css';
import './journal.css';
import './catalog.css';
import './conversion.css';
import './admin.css';
import './yalda.css';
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
            <head>
                <script
                    id="yektanet-analytics"
                    dangerouslySetInnerHTML={{
                        __html: `
                            if (!/^\\/admin(?:\\/|$)/.test(window.location.pathname)) {
                                !function (t, e, n) {
                                    t.yektanetAnalyticsObject = n, t[n] = t[n] || function () {
                                        t[n].q.push(arguments)
                                    }, t[n].q = t[n].q || [];
                                    var a = new Date, r = a.getFullYear().toString() + "0" + a.getMonth() + "0" + a.getDate() + "0" + a.getHours(),
                                        c = e.getElementsByTagName("script")[0], s = e.createElement("script");
                                    s.id = "ua-script-U475HIOz"; s.dataset.analyticsobject = n;
                                    s.async = 1; s.type = "text/javascript";
                                    s.src = "https://cdn.yektanet.ir/rg_woebegone/scripts_v3/U475HIOz/rg.complete.js?v=" + r;
                                    if (!e.getElementById(s.id)) c.parentNode.insertBefore(s, c)
                                }(window, document, "yektanet");
                            }
                        `,
                    }}
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
