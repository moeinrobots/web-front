'use client';

import Link from 'next/link';
import { useState } from 'react';
import { corporateBase, corporateAdvanced, customStoreDuration } from './terms';
import { YaldaPrice } from '../yalda-offer';

const options = [
    {key:'base', goal:'معرفی کسب‌وکار', title:'سایت شرکتی پایه', ...corporateBase,
        text:'برای معرفی خدمات و نمونه‌کارها در حداکثر ۵ صفحه، همراه با آموزش مدیریت سایت و ۴۵ روز پشتیبانی.'},
    {key:'advanced', goal:'گرفتن استعلام', title:'سایت شرکتی پیشرفته', ...corporateAdvanced,
        text:'برای چند خدمت با صفحه‌های جدا، فرم استعلام و وبلاگ، تا ۱۰ صفحه و سه ماه پشتیبانی.'},
    {key:'store', goal:'فروش آنلاین', title:'فروشگاه اینترنتی', duration:customStoreDuration, price:undefined,
        text:'برای فروش محصول با سبد خرید و پرداخت آنلاین. تنوع کالا، روش ارسال و اتصال به انبار روی هزینه اثر دارند.'},
];

export function QuickGuide() {
    const [option, choose] = useState(options[0]);
    return <section className="container quote-guide" aria-labelledby="guide-title" id="quick-budget">
        <div>
            <p className="studio-kicker">راهنمای هزینه و زمان اجرا</p>
            <h2 id="guide-title">مشتری در سایت شما چه کاری انجام دهد؟</h2>
            <div className="goal-choices" role="group" aria-label="هدف سایت">
                {options.map(item=><button key={item.key} aria-pressed={option.key===item.key}
                    onClick={()=>choose(item)}>{item.goal}</button>)}
            </div>
            <Link href="/pricing" className="studio-text-link">مقایسهٔ کامل تعرفه‌ها ←</Link>
        </div>
        <div className="goal-result">
            <div aria-live="polite" aria-atomic="true">
                <h3>{option.title}</h3>
                <p>{option.text}</p>
                <div className="goal-facts"><YaldaPrice price={option.price}/><span>{option.duration}</span></div>
            </div>
            <Link className="studio-button" href={`/contact?project=${option.key}#project-form`}>برآورد رایگان برای کسب‌وکار من</Link>
            <small>هزینهٔ دامنه، میزبانی و سرویس‌های جانبی جداست.</small>
        </div>
    </section>;
}
