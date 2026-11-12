// Phase 0 placeholder page body, shared by Inertia and Headless.
import type { Renderer } from './types';

export function Placeholder({ name, path, renderer }: { name: string; path: string; renderer: Renderer | undefined }) {
    return (
        <main className="placeholder">
            <p className="eyebrow">Rendered with {renderer?.label}</p>
            <h1 className="display">{name}</h1>
            <p className="lede">
                Phase 0 placeholder for <code>{path}</code>. {renderer?.stack}.
            </p>
        </main>
    );
}
