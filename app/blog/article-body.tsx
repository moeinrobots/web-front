import Link from 'next/link';
import type { ReactNode } from 'react';

function renderInlineLinks(text: string): ReactNode[] {
    const parts: ReactNode[] = [];
    let offset = 0;

    for (const match of text.matchAll(/\[([^\]\r\n]+)\]\((\/(?:[a-z0-9]+(?:[/-][a-z0-9]+)*\/?)?)\)/g)) {
        const [markup, label, href] = match;
        const index = match.index;
        parts.push(text.slice(offset, index), <Link href={href} key={index}>{label}</Link>);
        offset = index + markup.length;
    }

    parts.push(text.slice(offset));
    return parts;
}

export function ArticleBody({ blocks }: { blocks: string[] }) {
    return <>
        {blocks.map((block, index) => {
            if (block.startsWith('## ')) return <h2 id={'section-' + index} key={index}>{block.slice(3)}</h2>;
            const lines = block.split(/\r?\n/);
            if (lines.every((line) => line.startsWith('- '))) {
                return (
                    <ul key={index}>
                        {lines.map((line, listIndex) => (
                            <li key={listIndex}>{renderInlineLinks(line.slice(2))}</li>
                        ))}
                    </ul>
                );
            }
            return <p key={index}>{renderInlineLinks(block)}</p>;
        })}
    </>;
}
