import { useEffect, useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { HomeContent } from '@ui/pages/Home';
import { EntryContent } from '@ui/pages/Entry';
import { ListingContent } from '@ui/pages/Listing';
import { CreditsContent } from '@ui/pages/Credits';
import { Button } from '@ui/Editorial';
import { CardGrid } from '@ui/CardGrid';
import { Pagination } from '@ui/Pagination';
import type { SearchPageData } from '@ui/site-types';
import { SitePage, SiteLink } from './SitePage';
import { Missing, Unavailable } from './ErrorPage';
import type { PageResult } from './page-types';

export function Page({result}:{result:PageResult}) {
    switch(result.kind){
        case 'home': return <HomeContent page={result.page} Layout={SitePage} Link={SiteLink} />;
        case 'entry': return <EntryContent page={result.page} Layout={SitePage} Link={SiteLink} />;
        case 'listing': return <ListingContent page={result.page} Layout={SitePage} Link={SiteLink} />;
        case 'credits': return <CreditsContent page={result.page} Layout={SitePage} Link={SiteLink} />;
        case 'search': return <Search page={result.page} />;
        case 'error': return <Missing page={result.page} />;
        case 'unavailable': return <Unavailable name={result.name} />;
    }
}
function Search({page}:{page:SearchPageData}) {
    const router = useRouter();
    const [q,setQ] = useState(page.q);
    useEffect(()=>setQ(page.q),[page.q]);
    return <SitePage page={page}>
        <header className="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20"><p className="mb-6 text-eyebrow uppercase">Explore the museum</p><h1 className="mb-6 font-serif text-display text-balance">Search</h1>
            <form action={page.site.searchUrl} method="get" className="mt-10 max-w-190" onSubmit={event=>{event.preventDefault();void router.navigate({to:'/$',params:{_splat:'search'},search:{q}});}}>
                <label className="mb-3 block" htmlFor="search-query">Search exhibitions, events, makers and stories</label><div className="flex flex-col gap-4 md:flex-row"><input className="w-full min-w-0 flex-1 rounded border border-current bg-transparent p-4" id="search-query" name="q" type="search" value={q} onChange={event=>setQ(event.target.value)} maxLength={200} placeholder="Try ceramics or glass" /><Button label="Search" /></div>
            </form>
        </header>
        <section className="wrap pb-30" aria-label="Search results">{page.q!==''&&page.pagination?<><h2 className="mb-8 font-serif text-card leading-[1.1] text-balance">{`${page.pagination.total} ${page.pagination.total===1?'result':'results'} for “${page.q}”`}</h2><CardGrid cards={page.cards??[]} empty="No matches yet. Try a maker’s name, a material or a shorter search." Link={SiteLink} /><Pagination pagination={page.pagination} Link={SiteLink} /></>:<p>Enter a word or phrase to explore the collection.</p>}</section>
    </SitePage>;
}
