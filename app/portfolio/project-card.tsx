import Image from 'next/image';
import Link from 'next/link';
import { quoteLink } from '../quote-link';

export type PortfolioItem = {
    slug: string;
    title: string;
    category: string;
    description?: string;
    result?: string;
    website_url?: string;
    cover_url: string;
    caseStudy?: boolean;
    industry?: string;
};

export function ProjectPreview({
    item,
    sizes,
    priority = false,
}: {
    item: PortfolioItem;
    sizes: string;
    priority?: boolean;
}) {
    const domain = item.website_url
        ? new URL(item.website_url).hostname.replace(/^www\./, '')
        : '';

    return (
        <div className="device-preview">
            <div className="device-desktop" dir="ltr">
                <div className="device-toolbar" aria-hidden="true">
                    <span className="device-controls"><i /><i /><i /></span>
                    {domain && <span className="device-address">{domain}</span>}
                </div>
                <div className="device-desktop-screen">
                    <Image
                        src={item.cover_url}
                        alt={`نمای دسکتاپ وب‌سایت ${item.title}`}
                        fill
                        sizes={sizes}
                        unoptimized={priority && item.cover_url.startsWith('/portfolio/stores/')}
                        preload={priority}
                    />
                </div>
            </div>
            <div className="device-phone" aria-hidden="true">
                <div className="device-phone-screen">
                    <Image
                        src={`/portfolio/mobile/${item.slug}.webp`}
                        alt=""
                        unoptimized={priority}
                        fill
                        sizes={priority ? '(max-width: 860px) 46vw, 225px' : '(max-width: 600px) 25vw, 128px'}
                        preload={priority}
                    />
                </div>
            </div>
        </div>
    );
}

export function ProjectCard({
    item,
    heading: Heading = 'h2',
    sizes = '(max-width: 720px) 85vw, 42vw',
}: {
    item: PortfolioItem;
    heading?: 'h2' | 'h3';
    sizes?: string;
}) {
    const caseUrl = `/portfolio/${item.slug}`;

    return (
        <article className="showcase-card" data-study={item.caseStudy || undefined}>
            <ProjectPreview item={item} sizes={sizes} />
            <div className="showcase-card-body">
                <span className="showcase-category">{item.industry ?? item.category}</span>
                <Heading>{item.title}</Heading>
                <p>{item.description ?? item.result}</p>
                <div className="showcase-actions">
                    {item.website_url && (
                        <a
                            href={item.website_url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`مشاهدهٔ وب‌سایت ${item.title}`}
                        >
                            مشاهدهٔ سایت
                        </a>
                    )}
                    {item.caseStudy && (
                        <Link href={caseUrl} aria-label={`مطالعهٔ پروژهٔ ${item.title}`}>
                            جزئیات
                        </Link>
                    )}
                    <Link className="sample-order" href={quoteLink(caseUrl)} aria-label={'برآورد پروژه‌ای شبیه ' + item.title}>برآورد سایت مشابه</Link>
                </div>
            </div>
        </article>
    );
}
