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
                <svg className="work-orbit" aria-hidden="true" viewBox="0 0 640 410" fill="none">
                    <g transform="rotate(-24 320 205)" stroke="currentColor">
                        {[0, 1, 2, 3].map(n => <ellipse key={n} cx="320" cy="205" rx={358+n*14} ry={170+n*14} />)}
                    </g>
                    <path fill="#dcff9c" d="M66 51Q66 76 41 76Q66 76 66 101Q66 76 91 76Q66 76 66 51M605 310Q605 325 590 325Q605 325 605 340Q605 325 620 325Q605 325 605 310"/>
                </svg>
                <Link href={'/portfolio/' + project.slug} aria-label={'بررسی پروژهٔ ' + project.title}>
                    <ProjectPreview item={project} sizes="(max-width: 760px) 85vw, 44vw" priority />
                </Link>
            </div>
            <figcaption>
                <Link aria-live="polite" href={'/portfolio/' + project.slug}>
                    <span>مشاهدهٔ پروژه</span> {project.title}
                    <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17"><path d="M15 15 5 5M5 15V5h10" stroke="currentColor" strokeWidth="1.7" fill="none"/></svg>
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
