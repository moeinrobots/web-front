import type { Metadata } from 'next';
import { logoPath, logoSize, siteName } from './brand';

export const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://websaz.site'
).replace(/\/+$/, '');
export const homeTitle = 'طراحی سایت در مشهد | نمونه‌کار و تعرفه طراحی سایت';
export const defaultDescription =
    'طراحی سایت فروشگاهی و شرکتی در مشهد و همکاری آنلاین در سراسر ایران. نمونه‌کارهای وب‌ساز و تعرفه‌ها را مقایسه کنید و برآورد رایگان زمان و هزینه بگیرید.';
export const shareImagePath = '/websaz-share.jpg';
export const indexable = process.env.VERCEL_ENV !== 'preview';

export function absoluteUrl(path = '/') {
    return new URL(path, `${siteUrl}/`).toString();
}

export const serviceAreas = [
    { '@type': 'City', name: 'مشهد' },
    { '@type': 'Country', name: 'ایران' },
];
export const organizationId = `${absoluteUrl('/')}#organization`;
export const websiteId = `${absoluteUrl('/')}#website`;
export const logoSchema = {
    '@type': 'ImageObject',
    url: absoluteUrl(logoPath),
    width: logoSize,
    height: logoSize,
};
export function jsonLd(data: unknown) {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}
export function breadcrumbSchema(
    trail: readonly { name: string; path: string }[],
) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map(({ name, path }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            item: absoluteUrl(path),
        })),
    };
}
function concise(value: string, maxLength: number) {
    if (value.length <= maxLength) return value;
    const shortened = value.slice(0, maxLength + 1);
    const lastSpace = shortened.lastIndexOf(' ');
    return `${shortened.slice(0, lastSpace > maxLength * 0.65 ? lastSpace : maxLength).trim()}…`;
}
export function pageMetadata(
    title: string,
    description: string,
    path: string,
    image = shareImagePath,
): Metadata {
    const url = absoluteUrl(path);
    const seoTitle = concise(title, 58);
    const seoDescription = concise(description, 165);
    return {
        title: seoTitle,
        description: seoDescription,
        alternates: { canonical: url },
        robots: { index: indexable, follow: indexable },
        openGraph: {
            title: seoTitle,
            description: seoDescription,
            url,
            siteName,
            locale: 'fa_IR',
            type: 'website',
            images: [
                {
                    url: absoluteUrl(image),
                    width: image === shareImagePath ? 1200 : undefined,
                    height: image === shareImagePath ? 630 : undefined,
                    alt: seoTitle,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: seoTitle,
            description: seoDescription,
            images: [absoluteUrl(image)],
        },
    };
}
export function articleMetadata(
    title: string,
    description: string,
    path: string,
    publishedTime?: string | null,
    image = shareImagePath,
    modifiedTime?: string | null,
): Metadata {
    const metadata = pageMetadata(title, description, path, image);
    return {
        ...metadata,
        openGraph: {
            ...metadata.openGraph,
            type: 'article',
            publishedTime: publishedTime || undefined,
            modifiedTime: modifiedTime || undefined,
        },
    };
}
export function noIndexMetadata(title: string): Metadata {
    return {
        title,
        robots: {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
        },
    };
}
