import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { SiteHeader } from '@ui/SiteHeader';
import { SiteFooter } from '@ui/SiteFooter';
import { Switcher } from '@ui/Switcher';
import type { BasePageData, SiteLinkProps } from '@ui/site-types';
import type { ShowcaseData } from '@ui/types';
import { isSitePageLink } from '@ui/site-navigation';

export function SiteLink(props: SiteLinkProps) {
    const { page } = usePage<{ page: BasePageData }>().props;
    if (!isSitePageLink(props.href, page.site.homeUrl, page.site.nativePathPrefixes)) {
        return <a {...props} />;
    }
    return <Link {...props} />;
}

export function SitePage({ page, children }: { page: BasePageData; children: ReactNode }) {
    const { showcase } = usePage<{ showcase: ShowcaseData }>().props;
    const title = page.title === page.site.name ? page.title : `${page.title} · ${page.site.name}`;
    return <>
        <Head title={title}>
            <meta name="description" content={page.description} />
            <link rel="canonical" href={page.canonical} />
            <meta property="og:title" content={page.title} />
            <meta property="og:description" content={page.description} />
            <meta property="og:type" content={page.socialType} />
            <meta property="og:url" content={page.canonical} />
            <meta property="og:site_name" content={page.site.name} />
            {page.socialImage && <><meta property="og:image" content={page.socialImage.url} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content={page.socialImage.alt} /></>}
            {page.noindex && <meta name="robots" content="noindex, follow" />}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="theme-color" content="#f6f0e6" />
            <link rel="icon" href="/favicon.ico" />
        </Head>
        <a className="fixed top-3 left-8 z-100 -translate-y-[200%] bg-paper px-6 py-4 text-ink focus:translate-y-0" href="#main">Skip to content</a>
        <Switcher showcase={showcase} />
        <SiteHeader site={page.site} Link={SiteLink} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter site={page.site} Link={SiteLink} />
    </>;
}
