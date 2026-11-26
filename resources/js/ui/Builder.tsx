import { Arrow } from './Arrow';
import { Button, CardSection, Prose } from './Editorial';
import { SiteImage } from './SiteImage';
import { MuseumMap } from './MuseumMap';
import { Film } from './Film';
import type { BuilderBlock, SiteLinkComponent } from './site-types';

function Block({ block, Link }: { block: BuilderBlock; Link: SiteLinkComponent }) {
    switch (block.type) {
        case 'textBlock':
            return <section className="wrap py-16 md:py-30"><Prose heading={block.heading} body={block.body} /></section>;
        case 'imageBlock':
            return block.image && <section className="wrap py-16 md:py-30"><figure><SiteImage image={block.image} className="block max-h-180 w-full rounded object-cover" />{block.caption && <figcaption className="mt-3 text-sm text-muted">{block.caption}</figcaption>}</figure></section>;
        case 'galleryBlock':
            return <section className="wrap py-16 md:py-30">{block.heading && <h2 className="mb-8 font-serif text-title text-balance">{block.heading}</h2>}<div className="grid gap-6 md:grid-cols-2">{block.images.map((image, index) => <SiteImage key={`${image.src}-${index}`} image={image} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/3 max-h-140 size-full rounded object-cover" />)}</div></section>;
        case 'quoteBlock':
            return <section className="bg-clay py-16 md:py-30"><div className="wrap"><blockquote className="mx-auto max-w-260"><p className="font-serif text-quote">{`“${block.quote}”`}</p>{block.attribution && <footer className="mt-8 text-sm">— {block.attribution}</footer>}</blockquote></div></section>;
        case 'ctaBlock':
            return <section className="wrap py-16 md:py-30"><div className="md:grid md:grid-cols-[1.5fr_1fr] md:items-start md:gap-x-16 md:gap-y-6"><h2 className="mb-6 font-serif text-title text-balance md:row-span-2 md:mb-0">{block.heading}</h2>{block.summary && <p className="text-xl">{block.summary}</p>}{block.link && <Button href={block.link.url} label={block.link.label} Link={Link} className="mt-8 md:mt-0 md:justify-self-start" />}</div></section>;
        case 'videoBlock':
            return <Film url={block.url} poster={block.poster} caption={block.caption} />;
        case 'mapBlock':
            return <MuseumMap latitude={block.latitude} longitude={block.longitude} location={block.location} />;
        case 'hoursBlock': {
            const heading = block.heading || 'Opening hours';
            return <section className="wrap py-16 md:py-30"><div className="mx-auto max-w-190"><h2 className="mb-8 font-serif text-title text-balance">{heading}</h2><table className="w-full border-collapse"><caption className="sr-only">{heading}</caption><tbody>{block.hours.map((row, index) => <tr className="border-b border-ink/15" key={`${row.days}-${index}`}><th className="py-5 pr-6 text-left font-medium" scope="row">{row.days}</th><td className="py-5 text-right">{row.hours}</td></tr>)}</tbody></table></div></section>;
        }
        case 'relatedBlock':
            if (!block.eventList) return <CardSection heading={block.heading || 'Explore more'} cards={block.cards} Link={Link} />;
            if (!block.cards.length) return null;
            return <section className="bg-kiln py-16 text-paper md:py-30"><div className="wrap"><h2 className="mb-12 text-[clamp(3rem,14vw,5rem)] leading-none font-medium tracking-[-0.055em] uppercase md:mb-20 md:text-programme">{block.heading || 'Events & workshops'}</h2><div>{block.cards.map(item => <article key={item.url} className="group relative border-b border-paper/20 after:absolute after:-bottom-px after:left-0 after:h-px after:w-0 after:bg-paper/65 focus-within:after:w-full hover:after:w-full motion-safe:after:transition-[width] motion-safe:after:duration-500"><Link className="grid min-h-30 grid-cols-[1fr_auto] items-center gap-4 py-6 md:grid-cols-[2fr_7fr_3fr] md:gap-6" href={item.url}><p className="col-span-full text-sm md:col-span-1 md:text-base"><time className="flex gap-2 md:block" dateTime={item.programmeDate?.iso}>{item.programmeDate?.label}<span className="md:block">{item.year}</span></time></p><div><h3 className="font-serif text-card text-balance lg:text-[2.5rem]">{item.title}</h3>{item.summary && <p className="mt-3 max-w-[55ch] text-ui/[1.5]">{item.summary}</p>}</div><span className="flex items-center justify-end gap-6 pl-2"><span className="hidden translate-y-2.5 opacity-0 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 motion-safe:transition lg:inline">See event</span><Arrow /></span></Link></article>)}</div></div></section>;
    }
}

export function Builder({ blocks, Link }: { blocks: BuilderBlock[]; Link: SiteLinkComponent }) {
    return blocks.map(block => <Block key={block.id} block={block} Link={Link} />);
}
