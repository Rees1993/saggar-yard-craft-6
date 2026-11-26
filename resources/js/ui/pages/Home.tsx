import { useEffect, useRef, useState } from 'react';
import { Arrow } from '@ui/Arrow';
import { Builder } from '@ui/Builder';
import { Button, TextLink } from '@ui/Editorial';
import { SiteImage } from '@ui/SiteImage';
import type { HomePageData } from '@ui/site-types';
import type { SiteLayoutComponent, SiteLinkComponent } from '../site-types';

export function HomeContent({ page, Layout, Link }: { page: HomePageData; Layout: SiteLayoutComponent; Link: SiteLinkComponent }) {
    const poster = useRef<HTMLElement>(null);
    const [motion, setMotion] = useState(false);
    useEffect(() => {
        if (!poster.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setMotion(true); observer.disconnect(); }
        }, { threshold: .1 });
        observer.observe(poster.current);
        return () => observer.disconnect();
    }, []);
    const words = page.words;
    const zoom = 'size-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-soft motion-safe:group-hover:scale-103';
    return <Layout page={page}>
        <section ref={poster} className="group pt-12 pb-6 md:pt-16" data-poster="" data-motion={motion ? '' : undefined}>
            <div className="wrap">
                {page.homeEyebrow && <p className="mb-8 max-w-[24ch] text-[0.6875rem] leading-[1.4] tracking-[0.06em] text-kiln uppercase md:mx-auto md:mb-10 md:max-w-none md:text-center md:text-eyebrow">{page.homeEyebrow}</p>}
                <h1 className="mb-12 text-[17.9vw] leading-[0.88] font-[650] tracking-[-0.03em] text-nowrap uppercase group-data-[motion]:motion-safe:animate-poster-in md:mb-20 md:text-poster"><span className="block text-center">{words.length > 2 ? words.slice(0, -2).join(' ') : words.join(' ')}</span>{' '}<span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85em] md:mt-6 md:flex-nowrap md:justify-between md:gap-6 md:text-[0.67em]">{words.length > 2 && <span>{words[words.length - 2]}</span>}{page.image && <span className="relative order-3 mt-4 block h-37.5 w-full flex-none overflow-hidden md:order-none md:mt-0 md:h-[clamp(6.25rem,11vw,10.625rem)] md:w-auto md:flex-1" aria-hidden="true"><SiteImage image={page.image} eager sizes="(min-width: 768px) 35vw, calc(100vw - 2rem)" className="block size-full object-cover" /></span>}{words.length > 2 && <> <span>{words[words.length - 1]}</span></>}</span></h1>
                <div className="max-w-150 md:mx-auto md:max-w-162.5"><p className="font-serif text-[1.75rem] leading-[1.2] tracking-[-0.035em] md:text-lead">{page.summary}</p><Button href={page.site.visitUrl} label="Plan your visit" Link={Link} className="mt-8" /></div>
                <div className="mt-12 flex items-end justify-between gap-4 text-xs md:mt-16 md:items-start md:gap-6 md:text-[0.8125rem]">{page.tagline && <span className="max-w-[16ch] md:max-w-none">{page.tagline}</span>}<a className="group inline-flex min-h-11 items-center gap-3 hover:underline md:gap-2" href="#exhibitions">Explore the galleries<Arrow direction="down" /></a></div>
            </div>
        </section>
        <section className="py-16 md:py-30" id="visit">
            <div className="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-[8%]">
                {page.visitImage && <Link className="group block h-100 overflow-hidden rounded md:h-120 lg:h-140" href={page.site.aboutUrl} aria-label="Explore the museum’s story"><SiteImage image={page.visitImage} sizes="(min-width: 768px) 50vw, 100vw" className={zoom} /></Link>}
                <div className="max-md:row-start-1">
                    <p className="mb-6 text-eyebrow uppercase">A working potbank, turned museum</p>
                    <h2 className="mb-8 max-w-[8ch] font-serif text-[3.5rem] leading-[1.1] tracking-[-0.045em] text-balance md:text-[clamp(3rem,5.6vw,5rem)]">Visit the potbank.</h2>
                    <p className="text-[1.375rem]">{page.site.settings.locationName}</p>
                    <div className="my-6">{page.site.settings.openingHours.map((row, index) => <p key={`${row.days}-${index}`} className="flex justify-between gap-6 border-b border-ink/15 py-3">{row.days} <span>{row.hours}</span></p>)}</div>
                    {page.site.settings.admission && <p>{page.site.settings.admission}</p>}
                    <TextLink href={page.site.visitUrl} label="Visiting information" Link={Link} />
                </div>
            </div>
        </section>
        {!!page.featured.length && <section className="bg-surface py-16 md:py-30" id="exhibitions"><div className="wrap">
            <div className="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1.3fr_1fr] md:gap-8 lg:grid-cols-2 lg:gap-12"><div><p className="mb-6 text-eyebrow uppercase">In the galleries</p><h2 className="text-[12vw] leading-[1.1] tracking-[-0.055em] text-balance uppercase md:text-shout">Exhibitions</h2></div><div className="max-w-90 md:justify-self-end">{page.intro && <p>{page.intro}</p>}<TextLink href={page.site.exhibitionsUrl} label="See all exhibitions" Link={Link} /></div></div>
            <div className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">{page.featured.map(item => <article key={item.url} className="min-w-0"><Link className="group block" href={item.url}><div className="aspect-4/3 overflow-hidden rounded md:aspect-4/5">{item.image && <SiteImage image={item.image} sizes="(min-width: 768px) 30vw, 100vw" className={zoom} />}</div><div className="pt-6"><p className="mb-3 text-eyebrow uppercase">{item.section}{item.permanent ? ' · Permanent' : item.date && <> · <time dateTime={item.date.iso}>{item.date.label}</time></>}</p><h3 className="mb-4 flex justify-between gap-4 font-serif text-[2.25rem] leading-[1.15] tracking-[-0.045em] text-balance underline-offset-7 group-hover:underline md:text-[clamp(1.75rem,2.8vw,2.5rem)]">{item.title}<Arrow /></h3><p className="text-muted">{item.summary}</p></div></Link></article>)}</div>
        </div></section>}
        <Builder blocks={page.blocks} Link={Link} />
    </Layout>;
}
