import { Arrow } from './Arrow';
import { SiteImage } from './SiteImage';
import type { SiteCardData, SiteLinkComponent } from './site-types';

export function CardGrid({ cards, Link, headingLevel = 3, empty = 'There’s nothing here just yet. Please check back soon.' }: { cards: SiteCardData[]; Link: SiteLinkComponent; headingLevel?: 2 | 3; empty?: string }) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';
    return <div className="grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-3">
        {cards.length ? cards.map(card => <article className="min-w-0" key={card.url}>
            <Link className="group block" href={card.url}>
                {card.image && <div className="aspect-4/3 overflow-hidden rounded bg-surface"><SiteImage image={card.image} className="size-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-soft motion-safe:group-hover:scale-103" sizes="(min-width: 1440px) 419px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 768px) calc((100vw - 96px) / 2), calc(100vw - 32px)" /></div>}
                <div className="pt-6">
                    <p className="mb-3 text-eyebrow uppercase">{card.section + (card.permanent ? ' · Permanent' : card.date ? ' · ' : '')}{!card.permanent && card.date && <time dateTime={card.date.iso}>{card.date.label}</time>}</p>
                    <Heading className={`flex justify-between gap-4 font-serif text-card text-balance${headingLevel === 2 ? ' leading-[1.1]' : ''}`}>{card.title}<Arrow className="mt-2.5" /></Heading>
                    {card.summary && <p className="mt-4 text-muted">{card.summary}</p>}
                </div>
            </Link>
        </article>) : <p>{empty}</p>}
    </div>;
}
