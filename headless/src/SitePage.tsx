import { createLink, useLocation } from '@tanstack/react-router';
import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { SiteHeader } from '@ui/SiteHeader';
import { SiteFooter } from '@ui/SiteFooter';
import { Switcher } from '@ui/Switcher';
import type { BasePageData, SiteLinkProps } from '@ui/site-types';
import { isSitePageLink } from '@ui/site-navigation';
import { renderers, showcaseFor } from './showcase';

// Preserve the canonical anchor markup while retaining TanStack's navigation handlers.
const MuseumLink = createLink(forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { publicHref: string; pageCurrent?: SiteLinkProps['aria-current'] }>(function MuseumAnchor({publicHref,pageCurrent,...props},ref){
    return <a {...props} href={publicHref} aria-current={pageCurrent} data-status={undefined} ref={ref} />;
}));
export function SiteLink(props: SiteLinkProps) {
    const home = renderers.find(r=>r.key==='headless')!.url;
    if (!isSitePageLink(props.href,home,['admin','actions','api','up','.well-known','storage','build','vendor','cpresources'])) return <a {...props} />;
    const url = new URL(props.href,home);
    const {href, ...anchorProps} = props;
    return <MuseumLink {...anchorProps} activeProps={{}} publicHref={href} pageCurrent={props['aria-current']} to={url.pathname} search={Object.fromEntries(url.searchParams)} hash={url.hash.slice(1)} />;
}
export function SitePage({page,children}:{page:BasePageData;children:ReactNode}) {
    const location = useLocation();
    return <>
        <a className="fixed top-3 left-8 z-100 -translate-y-[200%] bg-paper px-6 py-4 text-ink focus:translate-y-0" href="#main">Skip to content</a>
        <Switcher showcase={showcaseFor(location.pathname + location.searchStr)} />
        <SiteHeader site={page.site} Link={SiteLink} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter site={page.site} Link={SiteLink} />
    </>;
}
