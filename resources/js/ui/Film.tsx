import { Arrow } from './Arrow';
import films from './film-accessibility.json';

type FilmEdition = (typeof films)[keyof typeof films];

export function Film({ url, poster, caption }: { url: string; poster: string | null; caption?: string | null }) {
    if (!url.startsWith('https://')) return null;

    const edition = (films as Partial<Record<string, FilmEdition>>)[url];
    return <section className="wrap py-16 md:py-30">
        <h2 className="mb-8 font-serif text-title text-balance">Watch the making</h2>
        <figure>
            <video className="block max-h-180 w-full rounded object-cover" controls preload="none" poster={poster ?? undefined} aria-label={edition?.title ?? (caption || 'Film')}>
                <source src={edition?.video ?? url} />
                {edition && <track kind="captions" src={edition.captions} srcLang="en" label="English" />}
                <a href={edition?.video ?? url}>Open the film file</a>
            </video>
            {edition ? <figcaption className="mt-3 text-sm text-muted"><a className="underline" href={edition.source}>Film by Holger Ellgaard</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Re-encoded for the web with captions and an audio-described edition.</figcaption>
                : caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
        </figure>
        {edition ? <>
            <details className="mt-4">
                <summary className="min-h-11 cursor-pointer py-2 underline">Play the audio-described version</summary>
                <video className="mt-3 block max-h-180 w-full rounded object-cover" controls preload="none" poster={poster ?? undefined} aria-label={`${edition.title} with audio description`}>
                    <source src={edition.audioDescribed} />
                    <track kind="captions" src={edition.captions} srcLang="en" label="English" />
                    <a href={edition.audioDescribed}>Open the audio-described film file</a>
                </video>
            </details>
            <p><a className="inline-block min-h-11 py-2 underline" href={edition.transcript}>Read the descriptive transcript</a></p>
        </> : <p className="mt-4"><a className="group inline-flex items-center gap-2 hover:underline" href={url}>Open the film file<Arrow /></a></p>}
    </section>;
}
