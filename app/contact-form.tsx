'use client';

import { useEffect, useRef, useState } from 'react';
import { isYaldaActive, isYaldaProject } from '../lib/yalda';
import { useYaldaActive } from './yalda-offer';

const examples: Record<string, string> = {
    'طراحی سایت شرکتی': 'برای شرکت معماری‌ام سایتی می‌خواهم که پروژه‌هایم را نمایش دهد و فرم درخواست مشاوره داشته باشد.',
    'فروشگاه اینترنتی': '۵۰ مدل لباس دارم. مشتری باید رنگ و سایز را انتخاب کند، آنلاین پرداخت کند و روش ارسال را مشخص کند.',
    'طراحی محصول اختصاصی': 'برای آموزشگاهم سامانه‌ای می‌خواهم که هنرجو بتواند کلاس رزرو کند و برنامه‌اش را ببیند.',
    'بازطراحی و بهبود سایت': 'در سایت فعلی، پیدا کردن محصولات در موبایل سخت است. می‌خواهم جست‌وجو و دسته‌بندی بهتر شود.',
    'طراحی سایت وردپرس': 'سایتی برای معرفی خدمات می‌خواهم که خودم بتوانم مقاله منتشر کنم و تصاویر پروژه‌ها را تغییر دهم.',
    'طراحی رابط و تجربه کاربری': 'مشتری در موبایل برای پیدا کردن محصول و انتخاب سایز مشکل دارد. طرح صفحات خرید را می‌خواهم.',
    'سئو و بهینه‌سازی': 'می‌خواهم صفحات محصولاتم برای جست‌وجوهایی مثل «خرید فرش دستباف» بیشتر دیده شوند.',
};

export function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    useEffect(() => {
        const form = formRef.current;
        if (!form || !window.IntersectionObserver) return;
        // Observe only the bottom strip occupied by the floating chat launcher.
        let observer: IntersectionObserver | undefined;
        function observeLauncherArea() {
            observer?.disconnect();
            if (!form) return;
            observer = new IntersectionObserver(([entry]) => {
                form.toggleAttribute('data-in-chat-area', entry.isIntersecting);
            }, { rootMargin: `-${Math.max(0, window.innerHeight - 108)}px 0px 0px 0px` });
            observer.observe(form);
        }
        observeLauncherArea();
        window.addEventListener('resize', observeLauncherArea);
        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', observeLauncherArea);
        };
    }, []);

    const yaldaActive = useYaldaActive();
    const [projectType, setProjectType] = useState('طراحی سایت شرکتی');
    const [plan, setPlan] = useState('');
    useEffect(() => {
        const choice = new URLSearchParams(window.location.search).get('project');
        if (choice === 'store') setProjectType('فروشگاه اینترنتی');
        if (choice === 'seo') setProjectType('سئو و بهینه‌سازی');
        if (choice === 'custom-website') setProjectType('طراحی محصول اختصاصی');
        if (choice === 'wordpress') setProjectType('طراحی سایت وردپرس');
        if (choice === 'ui-ux') setProjectType('طراحی رابط و تجربه کاربری');
        if (choice === 'base') setPlan('سایت شرکتی پایه');
        if (choice === 'advanced') setPlan('سایت شرکتی پیشرفته');
    }, []);
    const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(
        'idle',
    );

    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus('sending');
        const formElement = event.currentTarget;
        const form = new FormData(formElement);
        const requestedProject = String(form.get('projectType') || '');
        const description = (plan ? plan + '\n' : '') + String(form.get('message') || '');
        const claim = isYaldaActive() && isYaldaProject(requestedProject);
        const payload = {
            name: String(form.get('name') || ''),
            phone: String(form.get('phone') || ''),
            email: String(form.get('email') || ''),
            projectType: requestedProject,
            message: claim ? 'جشنواره یلدا ۱۴۰۵ | مشمول تخفیف ۳۰ درصدی هزینه طراحی سایت\n\n' + description : description,
            website: String(form.get('website') || ''),
        };

        try {
            const response = await fetch(
                '/api/leads',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: AbortSignal.timeout(12000),
                },
            );
            if (!response.ok) throw new Error();
            setStatus('done');
            setPlan('');
            formElement.reset();
            setProjectType('طراحی سایت شرکتی');
        } catch {
            setStatus('error');
        }
    }

    return (
        <form ref={formRef} id="project-form" className="contact-form mkt-contact-form" onSubmit={submit}>
            {yaldaActive && isYaldaProject(projectType) && (
                <div className="yalda-form-note">
                    <strong>۳۰٪ تخفیف جشنواره یلدا</strong>
                    <span>درخواست شما با تخفیف طراحی سایت ثبت می‌شود.</span>
                </div>
            )}
            <div className="contact-form-head">
                <span>فرم بررسی پروژه</span>
                <h2>درباره پروژه‌تان بنویسید</h2>
                <p>
                    درخواستتان را شخصاً بررسی می‌کنم. تمام مراحل همکاری آنلاین است.
                </p>
            </div>

            {plan && <div className="chosen-plan">بستهٔ انتخابی شما، {plan}<button type="button" onClick={() => setPlan('')}>حذف انتخاب</button></div>}
            <input
                className="hp"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
            />

            <div className="form-row">
                <label>
                    نام و نام خانوادگی
                    <input
                        name="name"
                        required
                        minLength={2}
                        autoComplete="name"
                        placeholder="برای نمونه: سارا احمدی"
                    />
                </label>
                <label>
                    شماره تماس
                    <input
                        name="phone" type="tel" dir="ltr"
                        required
                        minLength={8}
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                    />
                </label>
            </div>

            <div className="form-row">
                <label>
                    <span>ایمیل <small>اختیاری</small></span>
                    <input
                        name="email"
                        type="email" dir="ltr"
                        autoComplete="email"
                        placeholder="name@company.com"
                    />
                </label>
                <label>
                    نوع پروژه
                    <select name="projectType" value={projectType} onChange={(event) => { setProjectType(event.target.value); setPlan(''); }}>
                        {Object.keys(examples).map(type => <option key={type}>{type}</option>)}
                    </select>
                </label>
            </div>

            <label>
                شرح کوتاه پروژه
                <span id="brief-example" aria-live="polite">مثلاً {examples[projectType]}</span>
                <textarea
                    name="message"
                    rows={6}
                    required
                    minLength={10}
                    maxLength={yaldaActive && isYaldaProject(projectType) ? 2900 : plan ? 2950 : 3000}
                    placeholder="هدفتان و امکاناتی را که نیاز دارید بنویسید."
                    aria-label="شرح کوتاه پروژه"
                    aria-describedby="brief-example"
                />
            </label>

            <div className="contact-submit-row">
                <button
                    className="btn primary"
                    type="submit"
                    disabled={status === 'sending'}
                >
                    {status === 'sending'
                        ? 'در حال ثبت درخواست…'
                        : 'درخواست برآورد رایگان'}
                </button>
                <small>
                    اطلاعات شما فقط برای بررسی همین درخواست استفاده می‌شود.
                </small>
            </div>

            <div
                className={`form-message ${status}`}
                role="status"
                aria-live="polite"
            >
                {status === 'done' &&
                    'درخواست شما با موفقیت ثبت شد. حداکثر تا پایان روز کاری بعد با شما تماس می‌گیرم.'}
                {status === 'error' &&
                    'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید یا از طریق تلفن با من در ارتباط باشید.'}
            </div>
        </form>
    );
}
