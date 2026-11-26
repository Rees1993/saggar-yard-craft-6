import { Arrow } from './Arrow';
import { Button } from './Editorial';
import type { SiteData, SiteLinkComponent } from './site-types';

export function SiteFooter({ site, Link }: { site: SiteData; Link: SiteLinkComponent }) {
    return <footer className="bg-ink pt-16 pb-6 text-paper md:pt-20">
        <div className="wrap">
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8 lg:grid-cols-[6fr_3fr_3fr] lg:gap-16">
                <div className="col-span-2 md:col-span-1">
                    <h2 className="mb-8 max-w-[10ch] font-serif text-5xl leading-[1.1] tracking-[-0.045em] text-balance">Step inside<br />the potbank.</h2>
                    <p className="mb-4 max-w-[34ch] max-md:text-sm">Galleries, workshops and a working bottle oven in Stoke-on-Trent.</p>
                    <Button href={site.visitUrl} label="Plan your visit" Link={Link} variant="inverse" className="mt-8 max-md:text-sm" />
                </div>
                <div className="text-sm md:text-base">
                    <h3 className="mb-6 font-medium">Come and see us</h3>
                    <p className="mb-4">{site.settings.locationName}</p>
                    {site.settings.openingHours.map((row, index) => <p className="mb-4" key={`${row.days}-${index}`}>{row.days} <span className="ml-3">{row.hours}</span></p>)}
                    <Link className="group mt-6 inline-flex min-h-11 items-center gap-2 text-ui/[1.5] font-medium underline decoration-1 underline-offset-5 max-md:text-sm" href={site.visitUrl}>Opening times &amp; access<Arrow /></Link>
                </div>
                <div>
                    <h3 className="mb-6 font-medium max-md:text-sm">Keep in touch</h3>
                    {site.settings.contactEmail && <a className="wrap-anywhere hover:underline max-md:text-sm" href={`mailto:${site.settings.contactEmail}`}>{site.settings.contactEmail}</a>}
                    <div className="mt-6 grid justify-items-start">{site.settings.socialLinks.map((row, index) => <a key={`${row.url}-${index}`} className="inline-flex min-h-11 items-center hover:underline max-md:text-sm" href={row.url} rel="noopener">{row.network}</a>)}</div>
                </div>
            </div>
            <Link className="mt-16 mb-8 block text-signature font-semibold max-md:text-[11.3vw] whitespace-nowrap uppercase md:mt-30 md:mb-12" href={site.homeUrl}>{site.name}</Link>
            <div className="border-t border-paper/25 py-6 text-xs md:flex md:items-center md:justify-between md:gap-10">
                {site.settings.summary && <p className="max-w-[70ch]">{site.settings.summary}</p>}
                <Link className="mt-4 inline-flex min-h-11 items-center hover:underline md:mt-0" href={site.creditsUrl}>Photography &amp; credits</Link>
            </div>
        </div>
    </footer>;
}
