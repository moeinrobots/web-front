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
                <button type="button" onClick={openOffer} aria-haspopup="dialog">
                    <span>جشنواره یلدا</span>
                    <strong>۳۰٪ تخفیف طراحی سایت</strong>
                    <span className="yalda-strip-link">دریافت تخفیف</span>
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
                    <div className="yalda-poster">
                        <p className="yalda-eyebrow">جشنواره یلدای وب‌ساز</p>
                        <img src="/yalda/offer-30.webp" alt="" width={1536} height={1024} />
                        <div className="yalda-copy">
                            <h2 id="yalda-title">
                                <span className="sr-only">۳۰ درصد </span>تخفیف طراحی سایت
                            </h2>
                            <p id="yalda-description">فروشگاهی، شرکتی و اختصاصی</p>
                        </div>
                    </div>
                    <Link className="yalda-cta" href={yaldaOffer.contactUrl} onClick={() => dialog.current?.close()}>
                        همین حالا سایت خودتو با تخفیف تهیه کن
                    </Link>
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
                <strong>برآورد پس از بررسی امکانات</strong>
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
