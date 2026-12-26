'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ProjectPreview, type PortfolioItem } from './portfolio/project-card';

export function WorkPreview({ projects }: { projects: PortfolioItem[] }) {
    const [active, setActive] = useState(0);
    const project = projects[active];
    const move = (offset: number) => setActive(index => (index + offset + projects.length) % projects.length);

    return (
        <figure className="work-preview" aria-label="مرور نمونه‌کارها">
            <div className="work-stage">
                <Link href={'/portfolio/' + project.slug} aria-label={'بررسی پروژهٔ ' + project.title}>
                    <ProjectPreview item={project} sizes="(max-width: 760px) 85vw, 44vw" priority />
                </Link>
            </div>
            <figcaption>
                <Link aria-live="polite" href={'/portfolio/' + project.slug}>
                    <span>مشاهدهٔ پروژه</span> {project.title}
                </Link>
                <div className="work-controls">
                    {[1, -1].map(offset => (
                        <button key={offset} type="button" aria-label={offset === 1 ? 'نمونه‌کار بعدی' : 'نمونه‌کار قبلی'} onClick={() => move(offset)}>
                            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" style={{transform: offset === 1 ? 'rotate(180deg)' : undefined}}>
                                <path d="M4 12h16m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                            </svg>
                        </button>
                    ))}
                </div>
            </figcaption>
        </figure>
    );
}
