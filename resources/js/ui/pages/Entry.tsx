import { ContactDemo } from '@ui/ContactDemo';
import { Builder } from '@ui/Builder';
import { Button, CardSection, Prose } from '@ui/Editorial';
import { CardGrid } from '@ui/CardGrid';
import { Pagination } from '@ui/Pagination';
import { SiteImage } from '@ui/SiteImage';
import type { EntryPageData } from '@ui/site-types';
import type { SiteLayoutComponent, SiteLinkComponent } from '../site-types';

function Facts({ page, Link }: { page: EntryPageData; Link: SiteLinkComponent }) {
    switch (page.section) {
        case 'exhibitions': return <p className="mt-7">{page.facts.permanent ? 'Permanent collection' : <>{page.facts.start && <time dateTime={page.facts.start.iso}>{page.facts.start.label}</time>}{page.facts.end && <> — <time dateTime={page.facts.end.iso}>{page.facts.end.label}</time></>}</>}</p>;
        case 'events': return <><p className="mt-7">{page.facts.date && <time dateTime={page.facts.date.iso}>{page.facts.date.label}</time>}{page.facts.location && <> · {page.facts.location}</>}</p>{page.facts.booking && <Button href={page.facts.booking.url} label={page.facts.booking.label} Link={Link} className="mt-8" />}</>;
        case 'news': return <p className="mt-7"><time dateTime={page.facts.date.iso}>{page.facts.date.label}</time></p>;
        case 'artists': return page.facts.nationality && <p className="mt-7">{page.facts.nationality}</p>;
        default: return null;
    }
}

export function EntryContent({ page, Layout, Link }: { page: EntryPageData; Layout: SiteLayoutComponent; Link: SiteLinkComponent }) {
    return <Layout page={page}>
        <header className="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20">
            <nav className="mb-10 flex flex-wrap gap-3 text-sm" aria-label="Breadcrumb"><Link className="hover:underline" href={page.site.homeUrl}>Home</Link><span aria-hidden="true">/</span>{page.breadcrumbs.map(ancestor => <Breadcrumb key={ancestor.url} title={ancestor.title} url={ancestor.url} Link={Link} />)}<span aria-current="page">{page.entryTitle}</span></nav>
            <p className="mb-6 text-eyebrow uppercase">{page.eyebrow}</p>
            <h1 className="mb-6 max-w-300 font-serif text-display text-balance max-md:wrap-anywhere">{page.entryTitle}</h1>
            {page.summary && <p className="max-w-[65ch] text-xl">{page.summary}</p>}
            <Facts page={page} Link={Link} />
        </header>
        {page.image && <div className="wrap"><SiteImage image={page.image} eager className="block aspect-4/3 max-h-180 w-full rounded object-cover md:aspect-[16/8]" /></div>}
        <Builder blocks={page.blocks} Link={Link} />
        {page.body !== undefined && <section className="wrap py-16 md:py-30"><Prose body={page.body} /></section>}
        {!!page.gallery?.length && <section className="wrap py-16 md:py-30"><h2 className="mb-8 font-serif text-title text-balance">Selected works</h2><div className="grid gap-6 md:grid-cols-2">{page.gallery.map((image, index) => <SiteImage key={`${image.src}-${index}`} image={image} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/3 max-h-140 size-full rounded object-cover" />)}</div></section>}
        {page.related.map((section, index) => <CardSection key={`${section.heading}-${index}`} heading={section.heading} cards={section.cards} Link={Link} />)}
        {page.contactDemo && <ContactDemo />}
        {page.contactEmail && <section className="wrap py-16 md:py-30"><div className="mx-auto max-w-190"><Button href={`mailto:${page.contactEmail}`} label="Email the museum" Link={Link} /></div></section>}
        {page.section === 'topics' && <section className="wrap py-16 md:py-30"><h2 className="mb-8 font-serif text-title text-balance">Explore {page.entryTitle.toLocaleLowerCase(page.site.language)}</h2><CardGrid cards={page.cards} empty="More stories on this topic are on their way." Link={Link} /><Pagination pagination={page.pagination} Link={Link} /></section>}
        {!!page.topics.length && <nav className="wrap flex flex-wrap gap-6 pb-16" aria-label="Topics"><span>Explore:</span>{page.topics.map(topic => <Link key={topic.url} className="underline underline-offset-5" href={topic.url}>{topic.title}</Link>)}</nav>}
    </Layout>;
}

function Breadcrumb({ title, url, Link }: { title: string; url: string; Link: SiteLinkComponent }) {
    return <><Link className="hover:underline" href={url}>{title}</Link><span aria-hidden="true">/</span></>;
}
