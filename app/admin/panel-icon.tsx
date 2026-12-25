const paths = {
    inbox: 'M2 14l4-10h12l4 10v6H2zM2 14h6l2 3h4l2-3h6',
    post: 'M14 3H4v18h16V11M8 16l1-4L19 2l3 3-10 10zM16 5l3 3',
    visit: 'M14 3h7v7M21 3L10 14M10 5H4v15h15v-6',
    exit: 'M10 4H4v16h6M10 12h12m-5-5 5 5-5 5',
    refresh: 'M20 6v5h-5M4 18v-5h5M20 11a8 8 0 0 0-15-3M4 13a8 8 0 0 0 15 3',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6',
    phone: 'M6 3H3c0 11 7 18 18 18v-5l-5-2-2 2-6-6 2-2-2-5z',
    check: 'M4 12l5 5L20 6',
    all: 'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
    copy: 'M4 8h12v13H4zM8 4h12v13',
    plus: 'M5 12h14M12 5v14',
    trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
};
export function PanelIcon({ name }: { name: keyof typeof paths }) {
    return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
