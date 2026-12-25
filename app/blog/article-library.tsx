'use client';

import { useState, type ReactNode } from 'react';

type Entry = {slug: string; title: string; category: string; excerpt: string; card: ReactNode};

function normalize(text: string) {
    return text.toLowerCase().replace(/ك/g, 'ک').replace(/[يى]/g, 'ی').replace(/[\s\u200c\u064b-\u065fـ]/g, '');
}

export function ArticleLibrary({ entries }: { entries: Entry[] }) {
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState('');
    const groups = [
        ['فروشگاه اینترنتی', /فروشگاه|ecommerce|online-store/],
        ['سایت شرکتی', /شرکتی|corporate/],
        ['هزینه و زمان', /cost|timeline|هزینه|زمان‌بندی/],
        ['طراحی و سئو', /طراحی سایت|راهبرد دیجیتال|سئو|مدیریت پروژه/],
    ] as const;
    const pattern = groups.find(([label]) => label === topic)?.[1];
    const search = normalize(query);
    const matches = entries.filter(({title, slug, category, excerpt}) =>
        (!pattern || pattern.test(slug + ' ' + category + ' ' + title)) &&
        normalize([title, category, excerpt].join(' ')).includes(search)
    );
    return (
        <section className="container journal-content" aria-labelledby="latest-posts">
            <div className="library-head">
                <h2 id="latest-posts">مقاله‌ها <span role="status">{matches.length.toLocaleString('fa-IR')} مقاله</span></h2>
                <label className="library-search">
                    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
                    <input type="search" aria-label="جست‌وجوی مقاله" placeholder="جست‌وجو در مقاله‌ها" value={query} onChange={event => setQuery(event.target.value)} />
                </label>
            </div>
            <div className="library-tabs" role="group" aria-label="موضوع مقاله">
                {['', ...groups.map(([label]) => label)].map(label => (
                    <button key={label} type="button" aria-pressed={topic === label} onClick={() => setTopic(label)}>{label || 'همه'}</button>
                ))}
            </div>
            <div className="journal-grid">
                {matches.map(({slug, card}) => <div key={slug}>{card}</div>)}
            </div>
            {!matches.length && <div className="library-empty">
                <p>مقاله‌ای با این مشخصات پیدا نشد.</p>
                <button className="studio-button studio-button-primary" onClick={() => {setQuery(''); setTopic('');}}>نمایش همهٔ مقاله‌ها</button>
            </div>}
        </section>
    );
}
