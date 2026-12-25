'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ProjectCard, type PortfolioItem } from './project-card';

function normalize(value: string) {
    return value.toLowerCase().replace(/ك/g, 'ک').replace(/[يى]/g, 'ی')
        .replace(/[آأإ]/g, 'ا').replace(/[\s\u200c\u0640\u064b-\u065f-]/g, '');
}

export function PortfolioList({ items }: { items: PortfolioItem[] }) {
    const [active, setActive] = useState('');
    const [query, setQuery] = useState('');
    const group = (item: PortfolioItem) => item.industry ?? item.category;
    const categories = [...new Set(items.map(group))];
    const keyword = normalize(query);
    const matches = items.filter(item =>
        normalize([item.title, item.description, item.result, group(item), item.website_url].join(' ')).includes(keyword)
    );
    const visible = active ? matches.filter(item => group(item) === active) : matches;

    return (
        <>
            <div className="gallery-tools">
                <label className="gallery-search">
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="1.8" fill="none">
                        <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
                    </svg>
                    <input type="search" aria-label="جست‌وجوی نمونه‌کار" placeholder="نام پروژه یا زمینهٔ فعالیت، مثلاً پوشاک" maxLength={100}
                        value={query} onChange={event => setQuery(event.target.value)} />
                </label>
                <select className="gallery-select" aria-label="حوزهٔ فعالیت" value={active} onChange={event => setActive(event.target.value)}>
                    <option value="">همهٔ دسته‌ها</option>
                    {categories.map(category => <option key={category} value={category}>{category}</option>)}
                </select>
                <span role="status">{visible.length.toLocaleString('fa-IR')} پروژه</span>
            </div>
            <div className="mkt-portfolio-filter" role="group" aria-label="فیلتر نمونه‌کارها">
                {['', ...categories].map(category => (
                    <button key={category} className={active === category ? 'active' : ''} type="button"
                        aria-pressed={active === category} onClick={() => setActive(category)}>
                        {category || 'همه'}
                    </button>
                ))}
            </div>
            {visible.length ? (
                <div className="showcase-grid gallery-grid">
                    {visible.map(item => <ProjectCard key={item.slug} item={item} />)}
                </div>
            ) : (
                <div className="gallery-empty">
                    <h2>پروژه‌ای با این مشخصات پیدا نشد</h2>
                    <button type="button" className="studio-button studio-button-outline" onClick={() => {setActive(''); setQuery('');}}>نمایش همهٔ پروژه‌ها</button>
                    <Link href="/contact#project-form" className="studio-button studio-button-primary">بررسی پروژهٔ من</Link>
                </div>
            )}
        </>
    );
}
