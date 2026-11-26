import { Button } from '@ui/Editorial';
import type { BasePageData } from '@ui/site-types';
import { SitePage, SiteLink } from './SitePage';

export function Missing({page}:{page:BasePageData}) {
    return <><SitePage page={page}><section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">404 · A wrong turn</p><h1 className="font-serif text-display text-balance">This page isn’t<br />in the collection.</h1><p className="mt-6">It may have moved, or the address may be incomplete.</p><div className="mt-8 flex flex-col items-start gap-6 md:flex-row md:items-baseline"><Button href={page.site.homeUrl} label="Back to the museum" Link={SiteLink} /><SiteLink className="hover:underline" href={page.site.searchUrl}>Search the site</SiteLink></div></section></SitePage></>;
}
export function Unavailable({name,status=503}:{name:string;status?:500|503}) {
    return <><header className="pt-4 md:pt-6"><div className="wrap flex min-h-18 items-center rounded bg-surface px-4 py-3 md:min-h-20 md:px-6"><a className="text-[clamp(1.125rem,5.6vw,1.375rem)] leading-[0.95] font-[650] tracking-[-0.03em] uppercase md:text-2xl lg:text-[1.625rem]" href="/">{name}</a></div></header><main id="main" tabIndex={-1}>{status===503?<section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">A little maintenance</p><h1 className="font-serif text-display text-balance">Back in the workshop.</h1><p className="mt-6">The museum website is temporarily unavailable. Please visit again shortly.</p></section>:<section className="wrap min-h-[65svh] py-24"><p className="mb-6 text-eyebrow uppercase">{name}</p><h1 className="font-serif text-display text-balance">Something went wrong.</h1><p className="mt-6">Please try again in a moment.</p><Button href="/" label="Back to the museum" className="mt-8" /></section>}</main></>;
}
