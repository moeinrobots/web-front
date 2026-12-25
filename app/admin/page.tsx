'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArticleBody } from '../blog/article-body';
import { editorialPosts } from '../blog/editorial-posts';
import { postCovers } from '../blog/post-covers';
import { PanelIcon } from './panel-icon';
import { logoPath } from '../../lib/brand';

const BrandFavicon = () => (
    <img
        className="brand-favicon"
        src={logoPath}
        width={34}
        height={34}
        alt=""
        aria-hidden="true"
    />
);

type Lead = {
    id: string;
    name: string;
    phone: string;
    email?: string;
    project_type: string;
    message: string;
    status: 'new' | 'contacted' | 'qualified' | 'closed' | 'spam';
    created_at: string;
};
type Post = {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    cover_url?: string | null;
    is_published: boolean;
    fixed?: boolean;
    published_at?: string | null;
    created_at: string;
};
type PostDraft = {
    id?: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    coverUrl: string;
    isPublished: boolean;
};
type Filter = 'all' | Lead['status'];
type Section = 'requests' | 'posts';
const API = '/api';
const statusLabels: Record<Lead['status'], string> = {
    new: 'جدید',
    contacted: 'تماس گرفته شد',
    qualified: 'مناسب',
    closed: 'بسته‌شده',
    spam: 'اسپم',
};
const emptyPost: PostDraft = {
    slug: '',
    title: '',
    excerpt: '',
    content: '',
    category: 'طراحی سایت',
    coverUrl: '',
    isPublished: false,
};

function toDraft(post: Post): PostDraft {
    return {
        id: post.id, slug: post.slug, title: post.title, excerpt: post.excerpt,
        content: post.content, category: post.category, coverUrl: post.cover_url || '',
        isPublished: post.is_published,
    };
}

const fa = (value: number) => value.toLocaleString('fa-IR');
const digits = (text: string) => text.replace(/[۰-۹٠-٩]/g, d => String(d.charCodeAt(0) & 15));
const normalize = (text: string) => digits(text).toLowerCase().replace(/ك/g, 'ک').replace(/[يى]/g, 'ی').replace(/[\s\u200c\u064b-\u065fـ()-]/g, '');
const fixedPosts: Post[] = editorialPosts.map(post => ({
    ...post, id: post.slug, is_published: true, fixed: true, created_at: post.published_at,
}));
const cover = (slug: string, url?: string | null) =>
    url || (postCovers.has(slug) ? '/blog/covers/' + slug + '.webp' : '');
const dateLabel = (iso: string) => new Date(iso).toLocaleDateString('fa-IR', {day:'numeric', month:'long', year:'numeric'});

export default function AdminPage() {
    const [token, setToken] = useState('');
    const [leads, setLeads] = useState<Lead[]>([]);
    const [posts, setPosts] = useState<Post[]>([]);
    const [section, setSection] = useState<Section>('requests');
    const [initialDraft, setInitialDraft] = useState<PostDraft>(emptyPost);
    const [draft, setDraft] = useState<PostDraft | null>(null);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [filter, setFilter] = useState<Filter>('all');
    const [search, setSearch] = useState('');
    const [pending, setPending] = useState('');
    const [order, setOrder] = useState('newest');
    const [showPass, setShowPass] = useState(false);
    useEffect(() => {
        const saved = localStorage.getItem('websaz_admin_token');
        if (saved) {
            setToken(saved);
            void loadAll(saved);
        }
    }, []);
    async function authFetch(path: string, auth = token, init?: RequestInit) {
        const response = await fetch(`${API}${path}`, {
            ...init,
            headers: {
                ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
                ...init?.headers,
                Authorization: `Bearer ${auth}`,
            },
            signal: AbortSignal.timeout(10000),
        });
        if (response.status === 401) {
            logout();
            throw new Error('UNAUTHORIZED');
        }
        return response;
    }
    async function loadAll(auth = token) {
        setLoading(true);
        setError('');
        try {
            const [leadResponse, postResponse] = await Promise.all([
                authFetch('/admin/leads', auth),
                authFetch('/admin/posts', auth),
            ]);
            if (!leadResponse.ok || !postResponse.ok) throw new Error();
            setLeads((await leadResponse.json()).data);
            const list: Post[] = (await postResponse.json()).data;
            setPosts([...list.filter(row => !fixedPosts.some(post => post.slug === row.slug)), ...fixedPosts]
                .sort((a,b) => Date.parse(b.published_at || b.created_at) - Date.parse(a.published_at || a.created_at)));
        } catch (e) {
            if ((e as Error).message !== 'UNAUTHORIZED')
                setError('دریافت اطلاعات انجام نشد. دوباره به‌روزرسانی کنید.');
        } finally {
            setLoading(false);
        }
    }
    async function login(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError('');
        const data = new FormData(event.currentTarget);
        try {
            const response = await fetch(`${API}/admin/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: data.get('email'),
                    password: data.get('password'),
                }),
                signal: AbortSignal.timeout(8000),
            });
            if (!response.ok) {
                setError(response.status === 401 ? 'ایمیل یا رمز عبور صحیح نیست.' : 'ورود انجام نشد. کمی بعد دوباره تلاش کنید.');
                return;
            }
            const body = await response.json();
            localStorage.setItem('websaz_admin_token', body.token);
            setToken(body.token);
            await loadAll(body.token);
        } catch {
            setError('اتصال به سرور ممکن نیست؛ وضعیت بک‌اند را بررسی کنید.');
        } finally {
            setLoading(false);
        }
    }
    async function changeLead(id: string, status: Lead['status']) {
        if (pending) return;
        setPending(id);
        setError('');
        setNotice('');
        try {
            const response = await authFetch(`/admin/leads/${id}`, token, {
                method: 'PATCH',
                body: JSON.stringify({ status }),
            });
            if (!response.ok) throw new Error();
            setLeads(current => current.map(item => item.id === id ? { ...item, status } : item));
            setNotice('وضعیت درخواست به «' + statusLabels[status] + '» تغییر کرد.');
        } catch {
            setError('تغییر وضعیت ذخیره نشد. دوباره تلاش کنید.');
        } finally {
            setPending('');
        }
    }
    async function savePost(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!draft || saving) return;
        if (posts.some(p => p.slug === draft.slug && p.id !== draft.id)) {
            setError('این نامک قبلاً استفاده شده است. نام دیگری انتخاب کنید.');
            return;
        }
        setSaving(true);
        setError('');
        setNotice('');
        try {
            const response = await authFetch(
                draft.id ? `/admin/posts/${draft.id}` : '/admin/posts',
                token,
                {
                    method: draft.id ? 'PUT' : 'POST',
                    body: JSON.stringify(draft),
                },
            );
            if (!response.ok) {
                const body = await response.json().catch(() => null);
                throw new Error(
                    body?.error === 'VALIDATION_ERROR'
                        ? 'اطلاعات مقاله کامل یا معتبر نیست.'
                        : 'ذخیره مقاله انجام نشد.',
                );
            }
            setNotice(
                draft.isPublished
                    ? 'مقاله ذخیره و منتشر شد. نمایش تغییرات در سایت ممکن است تا یک دقیقه زمان ببرد.'
                    : 'پیش‌نویس مقاله ذخیره شد.',
            );
            setDraft(null);
            setInitialDraft(emptyPost);
            window.scrollTo({top:0});
            await loadAll();
        } catch (e) {
            setError((e as Error).message || 'ذخیره مقاله انجام نشد.');
        } finally {
            setSaving(false);
        }
    }
    async function removePost(post: Post) {
        if (
            !window.confirm(
                `مقاله «${post.title}» حذف شود؟ این عملیات قابل بازگشت نیست.`,
            )
        )
            return;
        setError('');
        setNotice('');
        try {
            const response = await authFetch(`/admin/posts/${post.id}`, token, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error();
            setPosts((current) =>
                current.filter((item) => item.id !== post.id),
            );
            setNotice('مقاله حذف شد.');
        } catch {
            setError('حذف مقاله انجام نشد.');
        }
    }
    function editPost(post: Post) {
        setNotice('');
        const next = toDraft(post);
        setInitialDraft(next);
        setDraft(next);
        setSection('posts');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function logout() {
        localStorage.removeItem('websaz_admin_token');
        setToken('');
        setLeads([]);
        setPosts([]);
        setDraft(null);
        setInitialDraft(emptyPost);
        setNotice('');
        setSearch('');
        setFilter('all');
        setShowPass(false);
        setSection('requests');
    }
    const visible = useMemo(() => {
        const query = normalize(search);
        return leads.filter(item => (filter === 'all' || item.status === filter) &&
            (!query || normalize([item.name,item.phone,item.email,item.project_type,item.message].join(' ')).includes(query)))
            .sort((a,b) => (order === 'newest' ? 1 : -1) * (Date.parse(b.created_at) - Date.parse(a.created_at)));
    }, [leads, filter, search, order]);
    const counts = useMemo(
        () => ({
            all: leads.length,
            new: leads.filter((x) => x.status === 'new').length,
            contacted: leads.filter((x) => x.status === 'contacted').length,
            qualified: leads.filter((x) => x.status === 'qualified').length,
            closed: leads.filter((x) => x.status === 'closed').length,
            spam: leads.filter((x) => x.status === 'spam').length,
        }),
        [leads],
    );
    const dirty = !!draft && (Object.keys(draft) as (keyof PostDraft)[]).some(key => draft[key] !== initialDraft[key]);
    useEffect(() => {
        if (!dirty) return;
        function warn(event: BeforeUnloadEvent) {
            event.preventDefault();
            event.returnValue = '';
        }
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, [dirty]);
    const articles = section === 'posts';
    const discard = () => !dirty
        || window.confirm('از ویرایشگر خارج شوید؟ تغییرات ذخیره‌نشده از دست می‌روند.');
    if (!token)
        return (
            <Login
                loading={loading}
                error={error}
                showPass={showPass}
                setShowPass={setShowPass}
                submit={login}
            />
        );

    return (
        <div className="desk">
            <header className="desk-bar">
                <div className="desk-width">
                    <div className="desk-logo"><BrandFavicon /> وب‌ساز <small>مدیریت</small></div>
                    <nav aria-label="مدیریت سایت">
                        {(['requests','posts'] as const).map(key =>
                            <button key={key} aria-pressed={section===key} onClick={() => {
                                setSection(key);
                                setNotice('');
                            }}>
                                <PanelIcon name={key==='requests'?'inbox':'post'} />
                                {key==='requests'?'درخواست‌ها':'مقاله‌ها'}
                                <span>{fa(key==='requests'?counts.new:posts.length)}</span>
                            </button>)}
                    </nav>
                    <div className="desk-tools">
                        <Link href="/" target="_blank" aria-label="مشاهدهٔ سایت"><PanelIcon name="visit"/><span>مشاهدهٔ سایت</span></Link>
                        <button aria-label="خروج" disabled={saving} onClick={() => {if(discard()) logout();}}><PanelIcon name="exit"/><span>خروج</span></button>
                    </div>
                </div>
            </header>
            <main className="desk-width">
                <header className="desk-title">
                    <div>
                        <p>مدیریت وب‌ساز / {articles?'مجله':'پیگیری مشتریان'}</p>
                        <h1>{articles ? draft ? 'ویرایشگر مقاله' : 'مدیریت مقاله‌ها' : 'درخواست‌های مشتریان'}</h1>
                    </div>
                    <div className="desk-tools">
                        <button disabled={loading || !!pending || saving} aria-label="به‌روزرسانی" onClick={()=>loadAll()}>
                            <PanelIcon name="refresh"/><span>{loading?'در حال دریافت…':'به‌روزرسانی'}</span>
                        </button>
                        {articles && !draft && <button className="desk-main" onClick={()=>{setNotice('');setInitialDraft(emptyPost);setDraft({...emptyPost});}}>
                            <PanelIcon name="plus"/>مقالهٔ جدید
                        </button>}
                    </div>
                </header>
                {error && <div role="alert" className="desk-note failure">{error}<button onClick={()=>setError('')}>بستن</button></div>}
                {notice && <div role="status" className="desk-note">{notice}<button onClick={()=>setNotice('')}>بستن</button></div>}
                {articles ? draft ?
                    <PostEditor draft={draft} setDraft={value=>{if(value || discard()) setDraft(value);}} save={savePost} saving={saving}/>
                    : <PostsView posts={posts} loading={loading} edit={editPost} remove={removePost}/>
                : <>
                    <section className="desk-metrics" aria-label="خلاصهٔ درخواست‌ها">
                        {([
                            ['new','درخواست جدید','inbox'],['contacted','تماس گرفته شده','phone'],
                            ['qualified','مناسب همکاری','check'],['all','همهٔ درخواست‌ها','all']
                        ] as const).map(([key,label,icon])=>
                            <button key={key} aria-pressed={filter===key} onClick={()=>{setSearch('');setFilter(key);}}>
                                <PanelIcon name={icon}/><strong>{fa(counts[key])}</strong><span>{label}</span>
                            </button>)}
                    </section>
                    <section className="desk-box">
                        <div className="desk-actions">
                            <Search value={search} set={setSearch} label="نام، تلفن، ایمیل یا شرح پروژه"/>
                            <select aria-label="ترتیب درخواست‌ها" value={order} onChange={event=>setOrder(event.target.value)}>
                                <option value="newest">جدیدترین ابتدا</option>
                                <option value="oldest">قدیمی‌ترین ابتدا</option>
                            </select>
                        </div>
                        <div className="desk-tabs">
                            {(Object.keys(counts) as Filter[]).map(key=>
                                <button key={key} aria-pressed={filter===key} onClick={()=>setFilter(key)}>
                                    {key==='all'?'همه':statusLabels[key]} <span>{fa(counts[key])}</span>
                                </button>)}
                        </div>
                        <div className="desk-results" role="status">{loading?'در حال دریافت…':fa(visible.length)+' درخواست'}</div>
                        {visible.map(item=><LeadCard key={item.id} item={item} change={changeLead} pending={pending} loading={loading}/>)}
                        {!visible.length && !loading && <Empty filtered={!!search || filter!=='all'} reset={()=>{setFilter('all');setSearch('');}}/>}
                    </section>
                </>}
            </main>
        </div>
    );
}

function Search({value,set,label}:{value:string;set:(v:string)=>void;label:string}) {
    return <label className="desk-search"><PanelIcon name="search"/><input type="search" aria-label={label} placeholder={label} value={value} onChange={event=>set(event.target.value)}/></label>;
}

function Empty({filtered,reset}:{filtered:boolean;reset:()=>void}) {
    return <div className="desk-empty"><PanelIcon name="inbox"/><p>{filtered?'نتیجه‌ای با این مشخصات پیدا نشد.':'هنوز موردی ثبت نشده است.'}</p>
        {filtered && <button onClick={reset}>پاک کردن فیلترها</button>}</div>;
}

function LeadCard({item,change,pending,loading}:{
    item: Lead; change:(id:string,status:Lead['status'])=>void; pending:string; loading:boolean;
}) {
    const [expanded,setExpanded] = useState(false);
    const [copy,setCopy] = useState('');
    const phone = digits(item.phone).replace(/[^+0-9]/g,'');
    const long = item.message.length > 170;
    return (
        <article className="desk-lead">
            <div className="desk-person">
                <span>{item.name.slice(0,1)}</span>
                <div><h2>{item.name}</h2><time dateTime={item.created_at}>{dateLabel(item.created_at)} · {new Date(item.created_at).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}</time></div>
            </div>
            <div className="desk-brief">
                <strong>{item.project_type}</strong>
                <p>{long && !expanded ? item.message.slice(0,170)+'…' : item.message}</p>
                {long && <button aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'نمایش کمتر':'ادامهٔ توضیحات'}</button>}
            </div>
            <div className="desk-contact">
                <a href={'tel:'+phone}><PanelIcon name="phone"/><bdi dir="ltr">{item.phone}</bdi></a>
                <button aria-label="کپی شماره" title="کپی شماره" onClick={async()=>{
                    try {await navigator.clipboard.writeText(phone);setCopy('کپی شد');}
                    catch {setCopy('کپی انجام نشد');}
                    setTimeout(()=>setCopy(''),2200);
                }}><PanelIcon name="copy"/></button>
                {copy && <small role="status">{copy}</small>}
                {item.email && <a dir="ltr" href={'mailto:'+item.email}>{item.email}</a>}
            </div>
            <label className="desk-status">
                {pending===item.id?'در حال ذخیره…':'وضعیت پیگیری'}
                <select disabled={!!pending || loading} data-status={item.status} value={item.status}
                    onChange={e=>change(item.id,e.target.value as Lead['status'])}>
                    {Object.entries(statusLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}
                </select>
            </label>
        </article>
    );
}

function PostsView({posts,loading,edit,remove}:{
    posts:Post[]; loading:boolean; edit:(post:Post)=>void; remove:(post:Post)=>void;
}) {
    const [query,setQuery] = useState('');
    const [mode,setMode] = useState('all');
    const [category,setCategory] = useState('');
    const groups = [
        {key:'all',label:'همه',rows:posts},
        {key:'published',label:'منتشرشده',rows:posts.filter(p=>p.is_published)},
        {key:'draft',label:'پیش‌نویس',rows:posts.filter(p=>!p.is_published)},
        {key:'fixed',label:'فقط خواندنی',rows:posts.filter(p=>p.fixed)},
    ];
    const rows = groups.find(g=>g.key===mode)!.rows.filter(p=>
        (!category || p.category===category) && normalize([p.title,p.category,p.slug,p.excerpt].join(' ')).includes(normalize(query)));
    return <section className="desk-box">
        <div className="desk-actions">
            <Search value={query} set={setQuery} label="جست‌وجوی عنوان، نامک یا خلاصه"/>
            <select aria-label="دسته‌بندی مقاله‌ها" value={category} onChange={e=>setCategory(e.target.value)}>
                <option value="">همهٔ دسته‌ها</option>
                {[...new Set(posts.map(p=>p.category))].map(text=><option key={text}>{text}</option>)}
            </select>
        </div>
        <div className="desk-tabs">
            {groups.map(g=><button key={g.key} aria-pressed={mode===g.key} onClick={()=>setMode(g.key)}>{g.label} <span>{fa(g.rows.length)}</span></button>)}
        </div>
        <div className="desk-results" role="status">{loading?'در حال دریافت…':fa(rows.length)+' مقاله'}</div>
        {rows.map(post=>{
            const url=cover(post.slug,post.cover_url);
            return <article className="desk-story" key={post.id}>
                {url ? <img src={url} alt="" referrerPolicy="no-referrer" loading="lazy"/> : <div className="desk-placeholder"><PanelIcon name="post"/></div>}
                <div>
                    <div className="desk-meta">
                        <span data-state={post.is_published?'published':'draft'}>{post.is_published?'منتشرشده':'پیش‌نویس'}</span>
                        <span>{post.category}</span>
                        {post.published_at && <time dateTime={post.published_at}>{dateLabel(post.published_at)}</time>}
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                </div>
                <div className="desk-story-tools">
                    {post.fixed ? <small>فقط خواندنی · ثبت‌شده در کد سایت</small> :
                        <button onClick={()=>edit(post)}><PanelIcon name="post"/>ویرایش</button>}
                    {post.is_published && <Link href={'/blog/'+post.slug} target="_blank" aria-label={'مشاهدهٔ '+post.title} title="مشاهده در سایت"><PanelIcon name="visit"/></Link>}
                    {!post.fixed && <button className="desk-danger" aria-label={'حذف '+post.title} title="حذف مقاله" onClick={()=>remove(post)}><PanelIcon name="trash"/></button>}
                </div>
            </article>;
        })}
        {!loading && !rows.length && <Empty filtered={!!query || !!category || mode!=='all'} reset={()=>{setMode('all');setQuery('');setCategory('');}}/>}
    </section>;
}

function Login({
    loading,
    error,
    showPass,
    setShowPass,
    submit,
}: {
    loading: boolean;
    error: string;
    showPass: boolean;
    setShowPass: (v: boolean) => void;
    submit: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
    return (
        <main className="admin-shell">
            <section className="login-showcase">
                <div className="login-brand">
                    <BrandFavicon /> وب‌ساز
                </div>
                <div>
                    <span className="login-chip">پنل یکپارچه مدیریت</span>
                    <h1>
                        درخواست‌ها و محتوای سایت،
                        <br />
                        مرتب و در دسترس.
                    </h1>
                    <p>
                        سرنخ‌های فروش را پیگیری کنید و نوشته‌های بلاگ را بدون
                        مراجعه به کد ایجاد یا به‌روزرسانی کنید.
                    </p>
                    <div className="login-points">
                        <span>✓ مدیریت درخواست‌ها</span>
                        <span>✓ انتشار و ویرایش مقاله</span>
                        <span>✓ مناسب موبایل و دسکتاپ</span>
                    </div>
                </div>
                <small>© ۱۴۰۵ وب‌ساز</small>
            </section>
            <section className="login-form-wrap">
                <form className="admin-login" onSubmit={submit}>
                    <div className="login-mobile-brand">
                        <BrandFavicon /> وب‌ساز
                    </div>
                    <span className="login-kicker">ورود امن مدیر</span>
                    <h2>خوش برگشتید</h2>
                    <p>برای ورود، اطلاعات حساب مدیریت را وارد کنید.</p>
                    <label>
                        آدرس ایمیل
                        <div className="login-input">
                            <span>@</span>
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="admin@websaz.site"
                                autoComplete="username"
                            />
                        </div>
                    </label>
                    <label>
                        رمز عبور
                        <div className="login-input">
                            <span>●</span>
                            <input
                                name="password"
                                type={showPass ? 'text' : 'password'}
                                required
                                placeholder="رمز عبور"
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                            >
                                {showPass ? 'پنهان' : 'نمایش'}
                            </button>
                        </div>
                    </label>
                    <button
                        className="btn primary login-submit"
                        disabled={loading}
                    >
                        {loading ? 'در حال بررسی…' : 'ورود به پنل'}
                        <b>←</b>
                    </button>
                    {error && <div className="login-error">! {error}</div>}
                    <Link href="/">بازگشت به سایت</Link>
                </form>
            </section>
        </main>
    );
}
function PostEditor({
    draft,
    setDraft,
    save,
    saving,
}: {
    draft: PostDraft;
    setDraft: (v: PostDraft | null) => void;
    save: (e: React.FormEvent<HTMLFormElement>) => void;
    saving: boolean;
}) {
    const [preview, setPreview] = useState(false);
    const words = draft.content.trim().split(/\s+/).filter(Boolean).length;
    const photo = draft.coverUrl
        ? (/^https?:\/\/[^/]+\//i.test(draft.coverUrl) ? draft.coverUrl : '')
        : cover(draft.slug);
    const update = <K extends keyof PostDraft>(key: K, value: PostDraft[K]) =>
        setDraft({ ...draft, [key]: value });
    return (
        <form className="admin-card post-editor" onSubmit={save}>
            <div className="post-editor-head">
                <div>
                    <span>{draft.id ? 'ویرایش نوشته' : 'نوشته جدید'}</span>
                    <h2>
                        {draft.id
                            ? draft.title || 'ویرایش مقاله'
                            : 'نوشتن مقالهٔ جدید'}
                    </h2>
                </div>
                <div className="desk-tools">
                    <button type="button" disabled={saving} aria-pressed={preview} onClick={()=>setPreview(!preview)}>{preview?'ادامهٔ ویرایش':'پیش‌نمایش'}</button>
                    <button type="button" disabled={saving} onClick={() => setDraft(null)}>بازگشت به فهرست</button>
                </div>
            </div>
            {preview && <article className="article-prose editor-preview">
                <small>{draft.category} · پیش‌نمایش</small>
                <h2>{draft.title || 'عنوان مقاله'}</h2>
                <p>{draft.excerpt}</p>
                {photo && <img src={photo} alt="تصویر شاخص" referrerPolicy="no-referrer"/>}
                <ArticleBody blocks={draft.content.trim().split(/\r?\n\s*\r?\n/)} />
                <button type="button" className="btn primary" onClick={()=>setPreview(false)}>بازگشت به ویرایش</button>
            </article>}
            <fieldset disabled={saving || preview} hidden={preview} className="post-editor-grid">
                <div className="post-editor-main">
                    <label>
                        عنوان مقاله
                        <input
                            required
                            minLength={5}
                            maxLength={180}
                            value={draft.title}
                            onChange={(e) => update('title', e.target.value)}
                            placeholder="یک عنوان روشن و مشخص بنویسید"
                        />
                    </label>
                    <label>
                        خلاصه مقاله
                        <textarea
                            required
                            minLength={20}
                            maxLength={500}
                            rows={3}
                            value={draft.excerpt}
                            onChange={(e) => update('excerpt', e.target.value)}
                            placeholder="خلاصه‌ای که در صفحه فهرست نمایش داده می‌شود"
                        />
                    </label>
                    <label>
                        متن مقاله{' '}
                        <small>{fa(words)} کلمه · {fa(Math.ceil(words/175))} دقیقه مطالعه</small>
                        <textarea
                            className="content-input"
                            required
                            minLength={50}
                            maxLength={30000}
                            rows={15}
                            value={draft.content}
                            onChange={(e) => update('content', e.target.value)}
                            placeholder="متن را بنویسید. برای شروع پاراگراف تازه، یک خط خالی ایجاد کنید."
                        />
                    </label>
                    <p className="desk-tip">برای تیتر از <bdi dir="ltr">## </bdi> و یک فاصله و برای فهرست از خط تیره و فاصله استفاده کنید. بین بخش‌ها یک خط خالی بگذارید.</p>
                </div>
                <aside className="post-editor-side">
                    <h3>تنظیمات انتشار</h3>
                    <label>
                        نامک انگلیسی
                        <input
                            dir="ltr"
                            required
                            minLength={3}
                            maxLength={120}
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                            value={draft.slug}
                            onChange={(e) =>
                                update(
                                    'slug',
                                    e.target.value
                                        .toLowerCase()
                                        .replace(/\s+/g, '-'),
                                )
                            }
                            placeholder="website-design-guide"
                        />
                        <small>فقط حروف انگلیسی کوچک، عدد و خط تیره</small>
                    </label>
                    <label>
                        دسته‌بندی
                        <input
                            required
                            minLength={2}
                            maxLength={80}
                            value={draft.category}
                            onChange={(e) => update('category', e.target.value)}
                            placeholder="طراحی سایت"
                        />
                    </label>
                    <label>
                        نشانی تصویر شاخص <small>اختیاری</small>
                        <input
                            dir="ltr"
                            type="url"
                            value={draft.coverUrl}
                            onChange={(e) => update('coverUrl', e.target.value)}
                            placeholder="https://..."
                        />
                    </label>
                    {photo && <img className="desk-cover" src={photo} referrerPolicy="no-referrer" alt="پیش‌نمایش تصویر شاخص"/>}
                    <label className="publish-switch">
                        <input
                            type="checkbox"
                            checked={draft.isPublished}
                            onChange={(e) =>
                                update('isPublished', e.target.checked)
                            }
                        />
                        <div>
                            <b>انتشار در سایت</b>
                            <small>
                                {draft.isPublished
                                    ? 'پس از ذخیره برای همه نمایش داده می‌شود.'
                                    : 'به‌صورت پیش‌نویس ذخیره می‌شود.'}
                            </small>
                        </div>
                    </label>
                    <button className="btn primary" disabled={saving}>
                        {saving
                            ? 'در حال ذخیره…'
                            : draft.isPublished
                              ? 'ذخیره و انتشار'
                              : 'ذخیره پیش‌نویس'}
                    </button>
                </aside>
            </fieldset>
        </form>
    );
}
