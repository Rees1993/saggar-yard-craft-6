// Renderer switcher. Same markup as _twig/_partials/switcher.twig and _components/showcase/switcher.blade.php.
// Plain <a> links on purpose: each renderer is a different app, so switching is a full page load.
import type { ShowcaseData } from './types';

export function Switcher({ showcase }: { showcase: ShowcaseData }) {
    const active = showcase.renderers.find((r) => r.key === showcase.current);

    return (
        <nav className="switcher" aria-label="Renderer">
            <span className="switcher__brand">{showcase.name}</span>
            <ul className="switcher__list">
                {showcase.renderers.map((renderer) => (
                    <li key={renderer.key}>
                        <a
                            className="switcher__link"
                            href={renderer.url + showcase.path}
                            aria-current={renderer.key === showcase.current ? 'page' : undefined}
                        >
                            {renderer.label}
                        </a>
                    </li>
                ))}
            </ul>
            {active && <span className="switcher__stack">{active.stack}</span>}
        </nav>
    );
}
