import type { CardFragment, ImageFragment, LinkFragment, BlocksFragment } from './gql/generated';
import type { ActionData, BuilderBlock, DateData, ProgrammeCardData, SiteCardData, SiteImageData, SitePaginationData } from '@ui/site-types';

export function image(value: ImageFragment | null | undefined, position?: string): SiteImageData | null {
    if (!value?.src) return null;
    const focal = value.focalPoint ?? [.5, .5];
    const srcset = [[value.small, 480], [value.medium, 720], [value.src, 960], [value.large, 1600]]
        .filter(([url]) => url)
        .map(([url, width]) => `${url} ${width}w`)
        .join(', ');
    return { src: value.src, srcset, width: value.width ?? 0, height: value.height ?? 0, alt: value.alt ?? '', position: position ?? `${(focal[0] ?? .5) * 100}% ${(focal[1] ?? .5) * 100}%`, placeholder: value.placeholderDataUrl };
}

export function rendererUrl(home: string, uri = '') {
    return `${home.replace(/\/$/, '')}/${uri === '__home__' ? '' : uri.replace(/^\/+|\/+$/g, '')}`;
}

export function localLink(value: LinkFragment | null, home: string, primary: string, fallback?: string): ActionData | null {
    if (!value?.url || value.type === 'entry' && value.entry?.status !== 'live' || value.type === 'asset' && value.asset?.status !== 'enabled') return null;
    const origin = primary.replace(/\/$/, '');
    const suffix = value.url.slice(origin.length);
    const url = value.url.toLowerCase().startsWith(origin.toLowerCase()) && (!suffix || /^[/?#]/.test(suffix)) ? home.replace(/\/$/, '') + suffix : value.url;
    return { url, label: value.label || fallback || value.entry?.title || value.asset?.title || 'Find out more' };
}

export function date(value: string | null | undefined, format: 'card' | 'long' | 'event' | 'news' | 'programme' = 'card'): DateData | null {
    if (!value) return null;
    const d = new Date(value);
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset' }).formatToParts(d).map(p => [p.type, p.value]));
    const day = String(Number(parts.day));
    const month = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', month: format === 'card' || format === 'programme' ? 'short' : 'long' }).format(d);
    const full = `${day} ${month} ${parts.year}`;
    const weekday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long' }).format(d);
    const iso = `${parts.year}-${parts.month}-${parts.day}`;
    const offset = parts.timeZoneName === 'GMT' ? '+00:00' : parts.timeZoneName.replace('GMT', '');
    return { label: format === 'programme' ? `${day} ${month}` : format === 'event' ? `${weekday} ${full}, ${parts.hour}:${parts.minute}` : full, iso: format === 'event' || format === 'news' ? `${iso}T${parts.hour}:${parts.minute}:${parts.second}${offset}` : iso };
}

export function card(entry: CardFragment, home: string): SiteCardData {
    const value = 'eventDate' in entry ? entry.eventDate : 'startDate' in entry ? entry.startDate : entry.sectionHandle === 'news' ? entry.postDate : null;
    return { title: entry.title ?? '', url: rendererUrl(home, entry.uri ?? ''), section: entry.section?.name ?? '', permanent: 'permanent' in entry && !!entry.permanent, date: date(value), summary: 'summary' in entry ? entry.summary : null, image: image('image' in entry ? entry.image[0] : null) };
}

export function blocks(values: (BlocksFragment | null)[], poster: string | null, home: string, primary: string, now: number): BuilderBlock[] {
    return values.flatMap((b, index): BuilderBlock[] => {
        if (!b) return [];
        const base = { id: b.id ?? `block-${index}`, heading: 'heading' in b ? b.heading ?? '' : '', caption: 'caption' in b ? b.caption ?? '' : '' };
        switch (b.__typename) {
            case 'textBlock_Entry': return [{ ...base, type: 'textBlock', body: b.body ?? '' }];
            case 'imageBlock_Entry': return [{ ...base, type: 'imageBlock', image: image(b.image[0]) }];
            case 'galleryBlock_Entry': return [{ ...base, type: 'galleryBlock', images: b.images.flatMap(i => { const result = image(i); return result ? [result] : []; }) }];
            case 'quoteBlock_Entry': return [{ ...base, type: 'quoteBlock', quote: b.quote ?? '', attribution: b.attribution }];
            case 'ctaBlock_Entry': return [{ ...base, type: 'ctaBlock', summary: b.summary, link: localLink(b.linkField, home, primary) }];
            case 'videoBlock_Entry': return [{ ...base, type: 'videoBlock', url: localLink(b.videoUrl, home, primary)?.url ?? '', poster }];
            case 'mapBlock_Entry': return [{ ...base, type: 'mapBlock', location: b.locationName ?? '', latitude: b.latitude, longitude: b.longitude }];
            case 'hoursBlock_Entry': return [{ ...base, type: 'hoursBlock', hours: (b.openingHours ?? []).flatMap(r => r ? [{ days: r.days ?? '', hours: r.hours ?? '' }] : []) }];
            case 'relatedBlock_Entry': {
                let entries = b.relatedEntries.filter((e): e is CardFragment => e !== null);
                const eventList = entries.length > 0 && entries.every(e => e.sectionHandle === 'events');
                if (eventList) entries = entries.filter(e => 'eventDate' in e && e.eventDate && Date.parse(e.eventDate) >= now).sort((a,b) => Date.parse('eventDate' in a ? a.eventDate ?? '' : '') - Date.parse('eventDate' in b ? b.eventDate ?? '' : ''));
                const cards: ProgrammeCardData[] = entries.map(e => ({ ...card(e, home), ...(eventList && 'eventDate' in e ? { programmeDate: date(e.eventDate, 'programme') ?? undefined, year: date(e.eventDate)?.iso.slice(0, 4) ?? '' } : {}) }));
                return [{ ...base, type: 'relatedBlock', eventList, cards }];
            }
            default: return [];
        }
    });
}

export function pagination(total: number, currentPage: number, baseUrl: string, query: URLSearchParams): SitePaginationData {
    const totalPages = Math.max(1, Math.ceil(total / 6));
    const url = (page: number) => {
        const params = new URLSearchParams(query); params.delete('page');
        if (page > 1) params.set('page', String(page));
        const suffix = params.toString(); return baseUrl + (suffix ? `?${suffix}` : '');
    };
    const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
    return { total, currentPage, totalPages, previous: currentPage > 1 ? url(currentPage-1) : null, next: currentPage < totalPages ? url(currentPage+1) : null, pages: Array.from({length: Math.min(5,totalPages)},(_,index)=>({number:start+index,url:url(start+index)})) };
}
