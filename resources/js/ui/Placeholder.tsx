// Phase 0 placeholder page body, shared by Inertia and Headless.
import type { Renderer } from './types';

export function Placeholder({ name, path, renderer }: { name: string; path: string; renderer: Renderer | undefined }) {
    return (
        <main className="wrap flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-16">
            <p className="text-eyebrow text-kiln uppercase">Rendered with {renderer?.label}</p>
            <h1 className="font-serif text-display text-balance">{name}</h1>
            <p className="text-lg text-muted">
                Phase 0 placeholder for <code className="rounded bg-surface px-1.5 py-0.5 text-ink">{path}</code>. {renderer?.stack}.
            </p>
        </main>
    );
}
