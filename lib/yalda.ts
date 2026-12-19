export const yaldaOffer = {
    id: 'yalda-1405',
    discount: 30,
    start: Date.parse('2026-12-19T00:00:00+03:30'),
    end: Date.parse('2026-12-23T00:00:00+03:30'),
    deadline: 'پایان ۱ دی',
    contactUrl: '/contact?campaign=yalda-1405#project-form',
};

export function isYaldaActive(now = Date.now()) {
    return now >= yaldaOffer.start && now < yaldaOffer.end;
}

export function discountedPrice(price: number) {
    return Math.round(price * (100 - yaldaOffer.discount) / 100);
}

export function isYaldaProject(projectType: string) {
    return [
        'طراحی سایت شرکتی',
        'فروشگاه اینترنتی',
        'طراحی محصول اختصاصی',
        'بازطراحی و بهبود سایت',
    ].includes(projectType);
}
