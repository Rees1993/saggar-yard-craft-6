import { Arrow } from './Arrow';
import { CardGrid } from './CardGrid';
import type { SiteCardData, SiteLinkComponent } from './site-types';

export function Button({ href, label, Link, variant = 'primary', className = '' }: { href?: string; label: string; Link?: SiteLinkComponent; variant?: 'primary' | 'inverse'; className?: string }) {
    const colours = variant === 'inverse' ? 'bg-kiln text-paper hover:bg-paper hover:text-ink' : 'bg-kiln text-paper hover:bg-ink';
    const classes = `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded py-3 pr-5 pl-5.5 text-ui font-medium ${colours} ${className}`.trim();
    if (href) return Link ? <Link className={classes} href={href}>{label}<Arrow /></Link> : <a className={classes} href={href}>{label}<Arrow /></a>;
    return <button className={classes} type="submit">{label}<Arrow /></button>;
}

export function TextLink({ href, label, Link, className = '' }: { href: string; label: string; Link: SiteLinkComponent; className?: string }) {
    return <Link className={`group mt-6 inline-flex min-h-11 items-center gap-2 text-ui/[1.5] font-medium underline decoration-1 underline-offset-5 ${className}`.trim()} href={href}>{label}<Arrow /></Link>;
}

export function CardSection({ heading, cards, Link }: { heading: string; cards: SiteCardData[]; Link: SiteLinkComponent }) {
    if (!cards.length) return null;
    return <section className="wrap py-16 md:py-30"><h2 className="mb-8 font-serif text-title text-balance">{heading}</h2><CardGrid cards={cards} Link={Link} /></section>;
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character);
}

/** body is sanitized Markdown HTML from Craft GraphQL or SitePageResource; editorial headings remain escaped text. */
export function Prose({ body, heading }: { body: string; heading?: string }) {
    const html = (heading ? `<h2>${escapeHtml(heading)}</h2>` : '') + body;
    return <div className="mx-auto max-w-190 text-lg md:text-[1.1875rem] [&>*+*]:mt-6 [&_a]:underline [&_a]:underline-offset-5 [&_blockquote]:border-l-2 [&_blockquote]:border-current [&_blockquote]:pl-6 [&_h2]:mb-8 [&_h2]:font-serif [&_h2]:text-title [&_h2]:text-balance [&_h3]:font-serif [&_h3]:text-card [&_h3]:text-balance [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: html }} />;
}
