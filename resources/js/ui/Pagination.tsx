import { Arrow } from './Arrow';
import type { SiteLinkComponent, SitePaginationData } from './site-types';

export function Pagination({ pagination, Link }: { pagination: SitePaginationData; Link: SiteLinkComponent }) {
    if (pagination.totalPages <= 1) return null;
    const classes = 'group inline-flex items-center gap-1.5 rounded border border-ink/15 px-4.5 py-3 hover:underline aria-[current=page]:bg-ink aria-[current=page]:text-paper';
    return <nav className="flex flex-wrap items-center justify-center gap-3 pt-16" aria-label="Pagination">
        {pagination.previous && <Link className={classes} href={pagination.previous} rel="prev"><Arrow direction="left" /> Previous</Link>}
        {pagination.pages.map(page => <Link key={page.number} className={classes} href={page.url} aria-current={page.number === pagination.currentPage ? 'page' : undefined} aria-label={`Page ${page.number}`}>{page.number}</Link>)}
        {pagination.next && <Link className={classes} href={pagination.next} rel="next">Next <Arrow /></Link>}
    </nav>;
}
