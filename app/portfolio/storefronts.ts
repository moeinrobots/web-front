import type { PortfolioItem } from './project-card';
import { storefrontCaseStudies } from './storefront-case-studies';

const stores = [
    ['aliabadistore.com', 'پرده‌سرای علی‌آبادی', 'ویترین پرده و ملزومات دکوراسیون با دسته‌بندی محصولات بر اساس کاربرد.'],
    ['smartlifecctv.com', 'اسمارت لایف', 'فروشگاه دوربین مداربسته، لنز و قطعات تجهیزات نظارتی.'],
    ['goliranin.ir', 'گل ایرانیان', 'فروشگاه گل و گیاه آپارتمانی، با دسته‌بندی گیاهان و معرفی گونه‌های مختلف.'],
    ['mehmandoost-office.org', 'گروه صنعتی مهماندوست', 'کاتالوگ مبلمان اداری، صندلی کارشناسی و صندلی مدیریتی.'],
    ['azaryadak98.ir', 'آذر یدک', 'فروشگاه قطعات یدکی خودرو با ویترین قطعات داخلی و تزئینات کابین.'],
    ['julianteb.ir', 'جولیان طب', 'فروشگاه پوشاک پزشکی، اسکراب و لباس فرم درمانی.'],
    ['almatelstore.com', 'آلماتل', 'فروشگاه گوشی موبایل، ساعت هوشمند و لوازم جانبی دیجیتال.'],
    ['rojaqeshmshop.ir', 'فروشگاه روژا قشم', 'فروشگاه محصولات آرایشی، بهداشتی و مراقبت پوست و مو.'],
    ['piroozpart.com', 'پیروزپارت', 'فروشگاه لوازم یدکی خودرو با دسته‌بندی قطعات و پیشنهادهای خرید.'],
    ['bandar-butik.ir', 'بندر بوتیک', 'ویترین مدل‌ها و دسته‌بندی‌های کفش برای خرید آنلاین.'],
    ['isatisbargh.ir', 'ایساتیس برق', 'معرفی خدمات تأسیسات برقی در کنار فروشگاه تجهیزات برق ساختمان و روشنایی.'],
    ['payayadak.com', 'پایا یدک', 'فروشگاه قطعات خودرو از لوازم تزئینی کابین تا تجهیزات و اتصالات برقی.'],
    ['vista-pc.ir', 'ویستا پی‌سی', 'فروشگاه لوازم جانبی دیجیتال مانند هدست، شارژر و تجهیزات موبایل.'],
    ['tasisat-roygar.ir', 'تأسیسات رویگر', 'فروشگاه تجهیزات تأسیسات ساختمانی، پمپ، لوله و اتصالات.'],
    ['sadidpart.ir', 'فروشگاه سدید', 'کاتالوگ قطعات یدکی خودرو با دسترسی به محصولات از مسیر دسته‌بندی‌ها و برندها.'],
    ['bijanphone.com', 'بیژن فون', 'ویترین لوازم جانبی موبایل، گجت‌ها و کالاهای کاربردی.'],
    ['rasasanatyazd.ir', 'بازرگانی رسا صنعت', 'فروشگاه تجهیزات برق صنعتی شامل کلیدهای حفاظتی و تجهیزات تابلو برق.'],
    ['deghatyadak.ir', 'دقت یدک', 'فروشگاه تخصصی قطعات برقی خودرو مانند رله، چراغ و سنسور.'],
    ['hanypar.ir', 'فروشگاه هانیپا', 'فروشگاه قطعات الکترونیکی، آی‌سی، رله و تجهیزات صنعتی.'],
    ['yadakmodern-gharb.ir', 'یدک مدرن غرب', 'فروشگاه قطعات یدکی با دسته‌بندی تجهیزات و نمایش مشخصات هر قطعه.'],
    ['ghatatbartar-paytakht.ir', 'قطعات برتر پایتخت', 'فروشگاه لوازم یدکی خودرو با ویترین محصولات و معرفی خدمات فروش.'],
] as const;

const industries: Record<string, string> = {
    aliabadistore: 'خانه و دکوراسیون',
    'mehmandoost-office': 'خانه و دکوراسیون',
    goliranin: 'خانه و دکوراسیون',
    smartlifecctv: 'دیجیتال و تجهیزات',
    almatelstore: 'دیجیتال و تجهیزات',
    'vista-pc': 'دیجیتال و تجهیزات',
    bijanphone: 'دیجیتال و تجهیزات',
    hanypar: 'دیجیتال و تجهیزات',
    azaryadak98: 'قطعات خودرو',
    piroozpart: 'قطعات خودرو',
    payayadak: 'قطعات خودرو',
    sadidpart: 'قطعات خودرو',
    deghatyadak: 'قطعات خودرو',
    'yadakmodern-gharb': 'قطعات خودرو',
    'ghatatbartar-paytakht': 'قطعات خودرو',
    'tasisat-roygar': 'برق و تأسیسات',
    isatisbargh: 'برق و تأسیسات',
    rasasanatyazd: 'برق و تأسیسات',
    'bandar-butik': 'پوشاک و سبک زندگی',
    julianteb: 'پوشاک و سبک زندگی',
    rojaqeshmshop: 'پوشاک و سبک زندگی',
};

export const storefronts = stores.map(([domain, title, description]) => {
    const slug = domain.split('.')[0];

    return {
        slug,
        title,
        description,
        category: 'فروشگاه اینترنتی',
        industry: industries[slug],
        website_url: `https://${domain}/`,
        cover_url: `/portfolio/stores/${slug}.webp`,
        caseStudy: Boolean(storefrontCaseStudies[slug]),
    } satisfies PortfolioItem;
});
