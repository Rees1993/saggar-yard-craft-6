import { Arrow } from '@ui/Arrow';
import type { CreditsPageData } from '@ui/site-types';
import type { SiteLayoutComponent, SiteLinkComponent } from '../site-types';

export function CreditsContent({ page, Layout, Link }: { page: CreditsPageData; Layout: SiteLayoutComponent; Link: SiteLinkComponent }) {
    return <Layout page={page}>
        <header className="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20"><p className="mb-6 text-eyebrow uppercase">The showcase</p><h1 className="mb-6 font-serif text-display text-balance">Photography &amp; credits</h1><p className="max-w-[65ch] text-xl">Openly licensed photographs from Wikimedia Commons illustrate this fictional museum. They do not depict its staff, collection or premises.</p></header>
        <section className="wrap pb-30"><ul className="grid gap-8">{page.credits.map(image => <li key={image.url}><h2 className="mb-3 font-serif text-[1.625rem] leading-[1.1] tracking-[-0.045em] text-balance">{image.title}</h2><p className="wrap-anywhere">{image.credit}</p><a className="group mt-2 inline-flex items-center gap-2 hover:underline" href={image.url}>View image<Arrow /></a></li>)}</ul>{page.films.map((film, index) => <p key={index} className="mt-8">Film: {film}</p>)}</section>
    </Layout>;
}
