// Shared types for the React renderers (Inertia + Headless).

export type RendererKey = 'twig' | 'blade' | 'inertia' | 'headless';

export interface Renderer {
    key: RendererKey;
    label: string;
    url: string;
    stack: string;
}

/** Mirrors App\Support\Showcase::switcher(). */
export interface ShowcaseData {
    name: string;
    current: RendererKey | null;
    path: string;
    renderers: Renderer[];
}
