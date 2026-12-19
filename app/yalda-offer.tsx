'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { discountedPrice, isYaldaActive, yaldaOffer } from '../lib/yalda';

const seenKey = 'websaz-' + yaldaOffer.id;
let seenInMemory = false;

export function useYaldaActive() {
    const [active, setActive] = useState(false);

    useEffect(() => {
        function refresh() {
            setActive(isYaldaActive());
        }
        refresh();
        const now = Date.now();
        const nextChange = now < yaldaOffer.start ? yaldaOffer.start : yaldaOffer.end;
        const timer = nextChange > now
            ? window.setTimeout(refresh, Math.min(nextChange - now + 50, 2_147_483_647))
            : undefined;
        window.addEventListener('focus', refresh);
        document.addEventListener('visibilitychange', refresh);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('focus', refresh);
            document.removeEventListener('visibilitychange', refresh);
        };
    }, []);

    return active;
}

function wasSeen() {
    if (seenInMemory) return true;
    try {
        return sessionStorage.getItem(seenKey) === '1';
    } catch {
        return false;
    }
}

function rememberOffer() {
    seenInMemory = true;
    try {
        sessionStorage.setItem(seenKey, '1');
    } catch {}
}

export function YaldaOffer({ pause = false }: { pause?: boolean }) {
    const active = useYaldaActive();
    const dialog = useRef<HTMLDialogElement>(null);

    function openOffer() {
        if (isYaldaActive() && dialog.current && !dialog.current.open) {
            rememberOffer();
            dialog.current.showModal();
        }
    }

    useEffect(() => {
        if (!active || pause || wasSeen()) return;
        const timer = window.setTimeout(() => {
            if (!wasSeen()) openOffer();
        }, 1700);
        return () => window.clearTimeout(timer);
    }, [active, pause]);

    if (!active) return null;

    return (
        <>
            <div className="yalda-strip">
                <button type="button" onClick={openOffer}>
                    <span>جشنواره یلدا</span>
                    <strong>۳۰٪ تخفیف طراحی سایت</strong>
                    <span className="yalda-strip-link">دریافت تخفیف ←</span>
                </button>
            </div>
            <dialog
                className="yalda-dialog"
                ref={dialog}
                aria-labelledby="yalda-title"
                aria-describedby="yalda-description"
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <div className="yalda-panel">
                    <button className="yalda-close" type="button" aria-label="بستن جشنواره" onClick={() => dialog.current?.close()} autoFocus>
                        ×
                    </button>
                    <div className="yalda-visual" aria-hidden="true">
                        <div className="yalda-orbit yalda-orbit-first" />
                        <div className="yalda-orbit yalda-orbit-second" />
                        <div className="yalda-number">۳۰<span>٪</span></div>
                        <span className="yalda-visual-label">تخفیف طراحی سایت</span>
                    </div>
                    <div className="yalda-copy">
                        <p className="yalda-eyebrow">جشنواره شب یلدا</p>
                        <h2 id="yalda-title">یلدا، شروع یک سایت تازه</h2>
                        <p id="yalda-description">
                            سایت فروشگاهی، شرکتی و اختصاصی خود را با ۳۰ درصد تخفیف هزینه طراحی سفارش دهید.
                        </p>
                        <p className="yalda-deadline">فرصت ثبت درخواست تا {yaldaOffer.deadline}</p>
                        <Link className="yalda-cta" href={yaldaOffer.contactUrl} onClick={() => dialog.current?.close()}>
                            ثبت درخواست و دریافت تخفیف <span aria-hidden="true">←</span>
                        </Link>
                        <Link className="yalda-price-link" href="/pricing" onClick={() => dialog.current?.close()}>
                            مشاهده تعرفه‌های جشنواره
                        </Link>
                    </div>
                </div>
            </dialog>
        </>
    );
}

export function YaldaPrice({ price }: { price?: number }) {
    const active = useYaldaActive();
    const format = (amount: number) => amount.toLocaleString('fa-IR') + ' تومان';

    if (price === undefined) {
        return (
            <>
                <strong>برآورد پس از جلسه تحلیل</strong>
                {active && <span className="yalda-price-badge">۳۰٪ تخفیف هزینه طراحی</span>}
            </>
        );
    }

    return active ? (
        <>
            <s className="yalda-old-price">شروع از {format(price)}</s>
            <strong>شروع از {format(discountedPrice(price))}</strong>
            <span className="yalda-price-badge">قیمت ویژه یلدا</span>
        </>
    ) : <strong>شروع از {format(price)}</strong>;
}
