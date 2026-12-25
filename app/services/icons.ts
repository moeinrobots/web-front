import type { ServiceSlug } from './service-data';

export const serviceRoutes: Record<string, ServiceSlug> = {
    shop: 'ecommerce-website',
    company: 'corporate-website',
    custom: 'custom-website',
    wordpress: 'wordpress',
    uiux: 'ui-ux',
    seo: 'seo',
};

export const serviceIcons: Record<string, string> = {
    shop: 'M3 10V7l2-4h14l2 4v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM4 13v8h16v-8M9 21v-5h6v5M3 7h18',
    company: 'M3 21h18M5 21V4a1 1 0 0 1 1-1h8v18M14 9h5v12M8 7h3M8 11h3M8 15h3',
    custom: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
    wordpress: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM5 8h4m1 0h4M7 8l3 9 2.5-6M12 8l3 9 2.5-7q1-3-.5-4',
    uiux: 'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2ZM3 9h18M10 9v12M6 6h.2M9 6h.2',
    seo: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6M6 12l3-3 2 2 3-4',
};
