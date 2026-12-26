'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { telegramUrl } from '../lib/brand';
import { isYaldaActive, isYaldaProject } from '../lib/yalda';
import { useYaldaActive } from './yalda-offer';

const undecided = 'هنوز مطمئن نیستم';
const examples: Record<string, string> = {
    [undecided]: 'فروشندهٔ مبلمان هستم. نمی‌دانم برای کارم کاتالوگ با فرم استعلام بهتر است یا فروشگاه آنلاین.',
    'طراحی سایت شرکتی': 'برای شرکت معماری‌ام سایتی می‌خواهم که پروژه‌هایم را نمایش دهد و فرم درخواست مشاوره داشته باشد.',
    'فروشگاه اینترنتی': '۵۰ مدل لباس دارم. مشتری باید رنگ و سایز را انتخاب کند، آنلاین پرداخت کند و روش ارسال را مشخص کند.',
    'طراحی محصول اختصاصی': 'برای آموزشگاهم سامانه‌ای می‌خواهم که هنرجو بتواند کلاس رزرو کند و برنامه‌اش را ببیند.',
    'بازطراحی و بهبود سایت': 'در سایت فعلی، پیدا کردن محصولات در موبایل سخت است. می‌خواهم جست‌وجو و دسته‌بندی بهتر شود.',
    'طراحی سایت وردپرس': 'سایتی برای معرفی خدمات می‌خواهم که خودم بتوانم مقاله منتشر کنم و تصاویر پروژه‌ها را تغییر دهم.',
    'طراحی رابط و تجربه کاربری': 'مشتری در موبایل برای پیدا کردن محصول و انتخاب سایز مشکل دارد. طرح صفحات خرید را می‌خواهم.',
    'سئو و بهینه‌سازی': 'می‌خواهم صفحات محصولاتم برای جست‌وجوهایی مثل «خرید فرش دستباف» بیشتر دیده شوند.',
};

type Sample = {slug:string; title:string; image:string; company:boolean};

export function ContactForm({ samples }: {samples:Sample[]}) {
    const yaldaActive = useYaldaActive();
    const [projectType, setProjectType] = useState(undecided);
    const [plan, setPlan] = useState('');
    const [sample, setSample] = useState<Sample>();
    const [error, setError] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
    const statusBox = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const choice = params.get('project');
        const selected = samples.find(item => item.slug === params.get('sample'));
        if (selected) {
            setSample(selected);
            setProjectType(selected.company ? 'طراحی سایت شرکتی' : 'فروشگاه اینترنتی');
        } else if (choice === 'store') setProjectType('فروشگاه اینترنتی');
        else if (choice === 'seo') setProjectType('سئو و بهینه‌سازی');
        else if (choice === 'custom-website') setProjectType('طراحی محصول اختصاصی');
        else if (choice === 'wordpress') setProjectType('طراحی سایت وردپرس');
        else if (choice === 'ui-ux') setProjectType('طراحی رابط و تجربه کاربری');
        else if (choice === 'redesign') setProjectType('بازطراحی و بهبود سایت');
        else if (choice === 'base' || choice === 'advanced' || choice === 'company') {
            setProjectType('طراحی سایت شرکتی');
            if (choice !== 'company') setPlan(choice === 'base' ? 'سایت شرکتی پایه' : 'سایت شرکتی پیشرفته');
        }
    }, [samples]);

    useEffect(() => {
        if (status === 'done' || status === 'error') {
            statusBox.current?.focus({preventScroll:true});
            statusBox.current?.scrollIntoView({block:'center'});
        }
    }, [status]);

    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === 'sending' || status === 'done') return;
        const form = new FormData(event.currentTarget);
        const value = (key:string) => String(form.get(key) || '').trim();
        const phone = value('phone').replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)&15)).replace(/[\s()\-\u200e\u200f]/g,'');
        const name = value('name');
        if (name.length < 2 || !/^\+?[0-9]{8,15}$/.test(phone) || (phone.startsWith('09') && phone.length !== 11)) {
            const field = name.length < 2 ? 'name' : 'phone';
            const input = event.currentTarget.querySelector<HTMLInputElement>(`[name="${field}"]`);
            input?.setCustomValidity(field === 'name' ? 'لطفاً نام و نام خانوادگی را وارد کنید.' : 'شماره تماس را کامل و همراه با پیش‌شماره وارد کنید.');
            input?.reportValidity();
            return;
        }
        setStatus('sending');
        const claim = isYaldaActive() && isYaldaProject(projectType);
        const message = [
            claim && 'جشنواره یلدا ۱۴۰۵ | مشمول تخفیف ۳۰ درصدی هزینه طراحی سایت',
            plan,
            sample && 'نمونهٔ انتخابی مشتری، ' + sample.title,
            value('message').length < 10 && 'درخواست تماس برای مشاوره و برآورد هزینه',
            value('message'),
        ].filter(Boolean).join('\n');
        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({name, phone, email:value('email'), projectType, message, website:value('website')}),
                signal: AbortSignal.timeout(15000),
            });
            if (!response.ok) {
                setError(response.status === 429 ? 'تعداد تلاش‌ها زیاد است. کمی بعد دوباره امتحان کنید.' :
                    response.status === 400 ? 'نام، شماره و ایمیل را بررسی کنید.' : 'ارتباط با سرور برقرار نشد.');
                setStatus('error');
                return;
            }
            setStatus('done');
        } catch {
            setError('تأیید ثبت درخواست دریافت نشد.');
            setStatus('error');
        }
    }

    return (
        <form id="project-form" className="contact-form mkt-contact-form" onSubmit={submit}>
            {status === 'done' ? (
                <div ref={statusBox} tabIndex={-1} role="status" className="quote-done">
                    <span aria-hidden="true">✓</span>
                    <h2>درخواستتان ثبت شد</h2>
                    <p>وب‌ساز تا پایان روز کاری بعد با شماره‌ای که ثبت کردید تماس می‌گیرد.</p>
                    <a href={telegramUrl} target="_blank" rel="noreferrer">ارسال عکس یا توضیح بیشتر در تلگرام</a>
                </div>
            ) : <>
                <div className="contact-form-head">
                    <h2>درخواست تماس رایگان</h2>
                    <p>نام و شمارهٔ تماس کافی است. وب‌ساز تا پایان روز کاری بعد با شما تماس می‌گیرد.</p>
                </div>
                {yaldaActive && isYaldaProject(projectType) && <div className="yalda-form-note">۳۰٪ تخفیف جشنواره یلدا</div>}
                {plan && <div className="chosen-plan">{plan}<button type="button" onClick={()=>setPlan('')}>حذف انتخاب</button></div>}
                {sample && <div className="chosen-plan quote-sample">
                    <Image src={sample.image} width={78} height={48} alt="" />
                    <span>نمونهٔ انتخابی<b>{sample.title}</b></span>
                    <button type="button" onClick={()=>setSample(undefined)}>حذف</button>
                </div>}
                <fieldset disabled={status==='sending'}>
                    <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
                    <div className="form-row">
                        <label>نام
                            <input name="name" required maxLength={100} autoComplete="name" placeholder="نام و نام خانوادگی"
                                onInput={e=>e.currentTarget.setCustomValidity('')}/>
                        </label>
                        <label>شماره تماس
                            <input name="phone" type="tel" dir="ltr" required maxLength={25} inputMode="tel" autoComplete="tel"
                                placeholder="۰۹۱۲۱۲۳۴۵۶۷" onInput={e=>e.currentTarget.setCustomValidity('')}/>
                        </label>
                    </div>
                    <label>نوع پروژه
                        <select name="projectType" value={projectType} onChange={event=>{setProjectType(event.target.value);setPlan('');}}>
                            {Object.keys(examples).map(type=><option key={type}>{type}</option>)}
                        </select>
                    </label>
                    <details className="quote-extras">
                        <summary>توضیحات پروژه و ایمیل <small>اختیاری</small></summary>
                        <label>شرح کوتاه پروژه
                            <span id="brief-example" aria-live="polite">مثلاً {examples[projectType]}</span>
                            <textarea name="message" rows={4} maxLength={2800} placeholder="مشتری در سایت شما چه کاری انجام دهد؟" aria-label="شرح کوتاه پروژه" aria-describedby="brief-example"/>
                        </label>
                        <label>ایمیل
                            <input name="email" type="email" dir="ltr" autoComplete="email" maxLength={254} placeholder="name@company.com"
                                onInvalid={event=>{const box=event.currentTarget.closest('details'); if(box) box.open=true;}}/>
                        </label>
                    </details>
                    <div className="contact-submit-row">
                        <button className="btn primary" type="submit">{status==='sending'?'در حال ثبت…':'ثبت درخواست تماس'}</button>
                        <small>مشاوره رایگان است و الزامی به سفارش ندارید.</small>
                    </div>
                </fieldset>
                {status==='error' && <div className="form-message error" ref={statusBox} tabIndex={-1} role="alert">
                    {error} اطلاعاتی که وارد کردید در فرم مانده است.
                    <div><a href={telegramUrl} target="_blank" rel="noreferrer">پیام در تلگرام</a><a href="tel:+989157364942">تماس مستقیم</a></div>
                </div>}
            </>}
        </form>
    );
}
