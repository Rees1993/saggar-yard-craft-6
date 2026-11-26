import { useEffect, useRef } from 'react';
import { Arrow } from './Arrow';

export function MuseumMap({ latitude, longitude, location }: { latitude: number | null; longitude: number | null; location: string }) {
    const element = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const target = element.current;
        if (!target?.parentElement || typeof IntersectionObserver === 'undefined') return;
        let cancelled = false;
        let dispose: (() => void) | undefined;
        const observer = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            import('../museum-map.js').then(({ mountMap }) => {
                if (!cancelled) dispose = mountMap(target);
            }).catch(() => { /* The address and directions link are always available. */ });
        }, { rootMargin: '300px' });
        observer.observe(target.parentElement);
        return () => { cancelled = true; observer.disconnect(); dispose?.(); };
    }, [latitude, longitude, location]);
    const latitudeLabel = latitude ?? '';
    const longitudeLabel = longitude ?? '';
    return <section className="wrap py-16 md:py-30">
        <h2 className="mb-8 font-serif text-title text-balance">Find us</h2>
        <p className="text-[1.375rem]">{location}</p>
        <div ref={element} className="my-6 h-105 empty:invisible" data-museum-map="" data-latitude={latitudeLabel} data-longitude={longitudeLabel} data-label={location} role="region" aria-label={`Map showing ${location}`}></div>
        <p><a className="group inline-flex items-center gap-2 hover:underline" href={`https://www.openstreetmap.org/?mlat=${latitudeLabel}&mlon=${longitudeLabel}#map=16/${latitudeLabel}/${longitudeLabel}`}>Get directions on OpenStreetMap<Arrow /></a></p>
    </section>;
}
