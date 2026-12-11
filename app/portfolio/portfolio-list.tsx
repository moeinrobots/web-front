'use client';

import { useState } from 'react';
import { ProjectCard, type PortfolioItem } from './project-card';

export function PortfolioList({ items }: { items: PortfolioItem[] }) {
    const [active, setActive] = useState('');
    const categories = [...new Set(items.map((item) => item.industry ?? item.category))];
    const visible = active ? items.filter((item) => (item.industry ?? item.category) === active) : items;

    return (
        <>
            {categories.length > 1 && (
                <div className="mkt-portfolio-filter" role="group" aria-label="فیلتر نمونه‌کارها">
                    {['', ...categories].map((category) => (
                        <button
                            key={category}
                            className={active === category ? 'active' : ''}
                            type="button"
                            aria-pressed={active === category}
                            onClick={() => setActive(category)}
                        >
                            {category || 'همهٔ نمونه‌کارها'}
                        </button>
                    ))}
                </div>
            )}
            <p className="studio-gallery-result" role="status">{visible.length.toLocaleString('fa-IR')} پروژه</p>
            <div className="showcase-grid gallery-grid">
                {visible.map((item) => <ProjectCard key={item.slug} item={item} />)}
            </div>
        </>
    );
}
