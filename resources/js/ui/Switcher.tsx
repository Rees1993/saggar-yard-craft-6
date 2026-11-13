// Renderer switcher. Same markup and classes as _twig/_partials/switcher.twig and _components/showcase/switcher.blade.php.
// Plain <a> links on purpose: each renderer is a different app, so switching is a full page load.
import type { ShowcaseData } from './types';

export function Switcher({ showcase }: { showcase: ShowcaseData }) {
    const active = showcase.renderers.find((r) => r.key === showcase.current);

    return (
        <nav className="sticky top-0 z-60 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-ink px-4 py-2 text-[0.8125rem]/[1.43] text-paper md:justify-start md:px-[max(2rem,calc((100%-90rem)/2))]" aria-label="Renderer">
            <span className="text-eyebrow font-semibold uppercase">
                Craft CMS 6 showcase <span className="hidden font-normal tracking-normal normal-case opacity-80 md:inline">· same page, rendered with</span>
            </span>
            <ul className="flex gap-1">
                {showcase.renderers.map((renderer) => (
                    <li key={renderer.key}>
                        <a
                            className="inline-flex min-h-9 items-center rounded px-2.5 hover:bg-paper/15 aria-[current=page]:bg-kiln md:px-3.5"
                            href={renderer.url + showcase.path}
                            aria-current={renderer.key === showcase.current ? 'page' : undefined}
                        >
                            {renderer.label}
                        </a>
                    </li>
                ))}
            </ul>
            {active && <span className="ml-auto hidden text-xs opacity-80 md:inline">{active.stack}</span>}
        </nav>
    );
}
