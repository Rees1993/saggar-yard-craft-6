import { useEffect, useRef, useState } from 'react';
import { Arrow } from './Arrow';
import type { SiteData, SiteLinkComponent } from './site-types';

const menuControl = 'inline-flex min-h-11 items-center gap-2 rounded border border-current px-3 py-2.5 text-sm';

export function SiteHeader({ site, Link }: { site: SiteData; Link: SiteLinkComponent }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [ready, setReady] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        setReady(true);
        const desktop = matchMedia('(min-width: 768px)');
        const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);
    const close = () => dialog.current?.close();
    return <>
        <header className="pt-4 md:pt-6">
            <div className="group wrap flex min-h-18 flex-wrap items-center justify-between gap-3 rounded bg-surface px-4 py-3 md:min-h-20 md:flex-nowrap md:gap-8 md:px-6 md:py-4.5" data-menu-root="" data-menu-ready={ready ? '' : undefined}>
                <Link className="shrink-0 text-[clamp(1.125rem,5.6vw,1.375rem)] leading-[0.95] font-[650] tracking-[-0.03em] uppercase md:text-2xl lg:text-[1.625rem]" href={site.homeUrl} aria-label={`${site.name} — home`}>{site.name}</Link>
                <nav className="hidden flex-wrap items-center gap-x-4 md:flex lg:gap-x-6" aria-label="Main navigation">
                    {site.navigation.map(link => <Link key={link.url} className="inline-flex min-h-11 items-center text-sm underline-offset-5 hover:underline aria-[current=page]:underline lg:text-ui/[1.5]" href={link.url} aria-current={link.current ? 'page' : undefined}>{link.title}</Link>)}
                </nav>
                <details className="peer md:hidden group-data-[menu-ready]:not-open:not-focus-within:hidden">
                    <summary className={menuControl}>Menu <span aria-hidden="true">☰</span></summary>
                    <nav className="absolute inset-x-4 z-10 mt-2 grid rounded bg-surface p-4" aria-label="Mobile navigation without JavaScript">
                        {site.navigation.map(link => <a key={link.url} className="inline-flex min-h-11 items-center text-sm underline-offset-5 hover:underline aria-[current=page]:underline" href={link.url} aria-current={link.current ? 'page' : undefined}>{link.title}</a>)}
                    </nav>
                </details>
                <button className={`${menuControl} peer-open:hidden peer-focus-within:hidden md:hidden`} type="button" aria-controls="mobile-menu" aria-expanded={open} data-menu-toggle="" hidden={!ready} onClick={() => { dialog.current?.showModal(); setOpen(true); }}>Menu <span aria-hidden="true">☰</span></button>
            </div>
        </header>
        <dialog ref={dialog} id="mobile-menu" className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-ink p-6 text-paper backdrop:bg-ink" aria-labelledby="mobile-menu-title" onClose={() => setOpen(false)}>
            <div className="flex items-center justify-between gap-4"><h2 id="mobile-menu-title" className="font-serif text-[1.625rem] leading-[1.1] tracking-[-0.045em]">{site.name}</h2><button className="min-h-11 rounded border border-current px-4 py-2.5" type="button" data-menu-close="" autoFocus onClick={close}>Close <span aria-hidden="true">×</span></button></div>
            <nav className="mt-10 grid" aria-label="Mobile navigation">
                {site.navigation.map(link => <Link key={link.url} className="group flex items-center justify-between border-b border-paper/25 py-4 font-serif text-[2rem] leading-[1.2] hover:underline" href={link.url} aria-current={link.current ? 'page' : undefined} onClick={close}>{link.title}<Arrow /></Link>)}
            </nav>
        </dialog>
    </>;
}
