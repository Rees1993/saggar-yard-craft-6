import { CardGrid } from '@ui/CardGrid';
import { Pagination } from '@ui/Pagination';
import type { ListingPageData } from '@ui/site-types';
import type { SiteLayoutComponent, SiteLinkComponent } from '../site-types';

export function ListingContent({ page, Layout, Link }: { page: ListingPageData; Layout: SiteLayoutComponent; Link: SiteLinkComponent }) {
    return <Layout page={page}>
            <header className="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20"><p className="mb-6 text-eyebrow uppercase">{page.site.name}</p><h1 className="mb-6 font-serif text-display text-balance">{page.title}</h1><p className="max-w-[65ch] text-xl">{page.intro}</p></header>
            <section className="wrap pb-30" aria-label={page.title}>
                <CardGrid cards={page.cards} Link={Link} headingLevel={2} />
                <Pagination pagination={page.pagination} Link={Link} />
            </section>
    </Layout>;
}
