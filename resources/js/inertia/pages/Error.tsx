import { Head } from '@inertiajs/react';
import { Button } from '@ui/Editorial';
import type { BasePageData } from '@ui/site-types';
import { SitePage, SiteLink } from '../SitePage';

type ErrorData = (BasePageData & { status: 404; name: string }) | { status: number; name: string };

export default function Error({ page }: { page: ErrorData }) {
    if (page.status === 404 && 'site' in page) return <SitePage page={page}><section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">404 · A wrong turn</p><h1 className="font-serif text-display text-balance">This page isn’t<br />in the collection.</h1><p className="mt-6">It may have moved, or the address may be incomplete.</p><div className="mt-8 flex flex-col items-start gap-6 md:flex-row md:items-baseline"><Button href={page.site.homeUrl} label="Back to the museum" Link={SiteLink} /><SiteLink className="hover:underline" href={page.site.searchUrl}>Search the site</SiteLink></div></section></SitePage>;
    const messages: Record<number, [string, string]> = {
        401: ['Please sign in.', 'You need to sign in to view this page.'],
        403: ['This page is private.', 'You don’t have permission to view this page.'],
        405: ['That request isn’t supported.', 'Return to the page and try again.'],
        410: ['This page has gone.', 'This page is no longer available.'],
        419: ['Your session has expired.', 'Return to the form, refresh the page and try again.'],
        422: ['Please check your request.', 'Return to the page and check the information you entered.'],
        429: ['A little too fast.', 'Please wait a moment before trying again.'],
    };
    const [heading, message] = messages[page.status] ?? (page.status >= 500
        ? ['Something went wrong.', 'Please try again in a moment.']
        : ['We couldn’t complete that request.', 'Return to the page and try again.']);
    return <>
        <Head title={`${page.status === 503 ? 'Back soon' : heading.replace(/\.$/, '')} · ${page.name}`}><meta name="robots" content="noindex, follow" /><meta name="theme-color" content="#f6f0e6" /></Head>
        <header className="pt-4 md:pt-6"><div className="wrap flex min-h-18 items-center rounded bg-surface px-4 py-3 md:min-h-20 md:px-6"><a className="text-[clamp(1.125rem,5.6vw,1.375rem)] leading-[0.95] font-[650] tracking-[-0.03em] uppercase md:text-2xl lg:text-[1.625rem]" href="/">{page.name}</a></div></header>
        <main id="main" tabIndex={-1}>{page.status === 503 ? <section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">A little maintenance</p><h1 className="font-serif text-display text-balance">Back in the workshop.</h1><p className="mt-6">The museum website is temporarily unavailable. Please visit again shortly.</p></section> : <section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">{page.name}</p><h1 className="font-serif text-display text-balance">{heading}</h1><p className="mt-6">{message}</p><Button href="/" label="Back to the museum" className="mt-8" /></section>}</main>
    </>;
}
