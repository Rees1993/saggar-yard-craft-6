import { Form, usePage } from '@inertiajs/react';
import { Button } from '@ui/Editorial';
import { CardGrid } from '@ui/CardGrid';
import { Pagination } from '@ui/Pagination';
import type { SearchPageData } from '@ui/site-types';
import { page as pageRoute } from '../../routes/showcase/inertia';
import { SitePage, SiteLink } from '../SitePage';

export default function Search({ page }: { page: SearchPageData }) {
    const form = pageRoute.form({ path: 'search' });
    // Domain-scoped Wayfinder routes omit custom ports; keep the configured renderer origin.
    const origin = new URL(page.site.homeUrl);
    const action = new URL(form.action, origin);
    action.host = origin.host;
    action.protocol = origin.protocol;
    const { errors: sharedErrors } = usePage<{ errors: { q?: string } }>().props;
    return <SitePage page={page}>
        <header className="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20">
            <p className="mb-6 text-eyebrow uppercase">Explore the museum</p><h1 className="mb-6 font-serif text-display text-balance">Search</h1>
            <Form {...form} action={action.href} className="mt-10 max-w-190">
                {({ errors }) => {
                    const error = errors.q ?? sharedErrors.q;
                    return <><label className="mb-3 block" htmlFor="search-query">Search exhibitions, events, makers and stories</label><div className="flex flex-col gap-4 md:flex-row"><input key={page.q} className="w-full min-w-0 flex-1 rounded border border-current bg-transparent p-4" id="search-query" name="q" type="search" defaultValue={page.q} maxLength={200} placeholder="Try ceramics or glass" aria-invalid={error ? true : undefined} aria-describedby={error ? 'search-error' : undefined} /><Button label="Search" /></div>{error && <p id="search-error" className="mt-3" role="alert">{error}</p>}</>;
                }}
            </Form>
        </header>
        <section className="wrap pb-30" aria-label="Search results">{page.q !== '' && page.pagination ? <><h2 className="mb-8 font-serif text-card leading-[1.1] text-balance">{`${page.pagination.total} ${page.pagination.total === 1 ? 'result' : 'results'} for “${page.q}”`}</h2><CardGrid cards={page.cards ?? []} empty="No matches yet. Try a maker’s name, a material or a shorter search." Link={SiteLink} /><Pagination pagination={page.pagination} Link={SiteLink} /></> : <p>Enter a word or phrase to explore the collection.</p>}</section>
    </SitePage>;
}
