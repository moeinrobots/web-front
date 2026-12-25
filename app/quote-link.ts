const services: Record<string,string> = {
    'corporate-website': 'company', 'ecommerce-website': 'store',
    'custom-website': 'custom-website', 'ui-ux': 'ui-ux', wordpress: 'wordpress', seo: 'seo',
};

export function quoteLink(pathname: string) {
    const [,section,slug] = pathname.split('/');
    if (section === 'contact') return '#project-form';
    if (section === 'portfolio' && slug) return '/contact?sample=' + encodeURIComponent(slug) + '#project-form';
    let project = '';
    if (section === 'services' && Object.hasOwn(services,slug)) project = services[slug];
    if (section === 'blog' && slug) {
        if (/^(ecommerce-|online-store-)/.test(slug)) project = 'store';
        if (slug.startsWith('corporate-')) project = 'company';
        if (slug === 'technical-seo-basics') project = 'seo';
        if (slug === 'website-redesign-signs') project = 'redesign';
    }
    return '/contact' + (project ? '?project=' + project : '') + '#project-form';
}
